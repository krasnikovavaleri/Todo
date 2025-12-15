using Microsoft.AspNetCore.Mvc;
using TodoAPI.Contracts;
using TodoAPI.Interfaces;
using TodoAPI.Models;
using TodoAPI.Services;

namespace TodoAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TodoController : ControllerBase
    {
        private readonly ITodoService _service;

        public TodoController(ITodoService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<List<Note>>> GetTodos() =>
            await _service.GetAll();

        [HttpGet("{id}")]
        public async Task<ActionResult<Note>> GetTodo(Guid id)
        {
            var todo = await _service.GetById(id);
            if (todo == null) return NotFound();
            return todo;
        }

        [HttpGet("search")]
        public async Task<ActionResult<List<Note>>> Search(string title)
        {
            var todos = await _service.Search(title);
            return Ok(todos);
        }

        [HttpPost]
        public async Task<ActionResult<Note>> CreateTodo([FromBody] CreateNoteRequest request)
        {
            await _service.Add(request);
            return Ok();
        }

        [HttpPatch("{id}/complete")]
        public async Task<IActionResult> UpdateTodo(Guid id, [FromBody] bool isCompleted)
        {
            await _service.UpdateIsCompleted(id, isCompleted);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTodo(Guid id)
        {
            await _service.Delete(id);
            return Ok();
        }
    }
}
