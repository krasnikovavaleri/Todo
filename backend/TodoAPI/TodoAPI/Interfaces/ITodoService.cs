using TodoAPI.Contracts;
using TodoAPI.Models;

namespace TodoAPI.Interfaces
{
    public interface ITodoService
    {
        Task<List<Note>> GetAll();
        Task<Note?> GetById(Guid id);
        Task<List<Note>> Search(string title);
        Task Add(CreateNoteRequest request);
        Task UpdateIsCompleted(Guid id, bool isCompleted);
        Task Delete(Guid id);
    }
}
