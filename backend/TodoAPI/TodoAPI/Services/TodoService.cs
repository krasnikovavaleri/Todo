using Microsoft.EntityFrameworkCore;
using TodoAPI.Contracts;
using TodoAPI.Data;
using TodoAPI.Interfaces;
using TodoAPI.Models;

namespace TodoAPI.Services
{
    public class TodoService: ITodoService
    {
        private readonly TodoDbContext _context;

        public TodoService(TodoDbContext context)
        {
            _context = context;
        }

        public async Task<List<Note>> GetAll()
        {
            return await _context.Notes.AsNoTracking().ToListAsync();
        }

        public async Task<Note?> GetById(Guid id)
        {
            return await _context.Notes.FindAsync(id);
        }

        public async Task<List<Note>> Search(string title)
        {
            return await _context.Notes
                 .Where(t => t.Title.Contains(title))
                 .ToListAsync();
        }
        public async Task Add(CreateNoteRequest request)
        {
            var note = new Note
            {
                Title = request.title,
                Description = request.description,
                IsCompleted = false
            };
            await _context.Notes.AddAsync(note);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateIsCompleted(Guid id, bool isCompleted)
        {
            var existing = await _context.Notes.FindAsync(id);
            if (existing == null) return;

            existing.IsCompleted = isCompleted;
            await _context.SaveChangesAsync();
        }

        public async Task Delete(Guid Id)
        {
            await _context.Notes.Where(c => c.Id == Id)
            .ExecuteDeleteAsync();
            await _context.SaveChangesAsync();
        }
    }
}
