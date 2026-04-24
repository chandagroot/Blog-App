using Microsoft.AspNetCore.Mvc;
using blog_site_backened.Models;
using System.Linq;

namespace blog_site_backened.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("signup")]
        public IActionResult Signup(User user)
        {
            _context.Users.Add(user);
            _context.SaveChanges();
            return Ok("User Registered");
        }

        [HttpPost("login")]
        public IActionResult Login(LoginDto user)
        {
            var existingUser = _context.Users
                .FirstOrDefault(x => x.Email == user.Email && x.Password == user.Password);

            if (existingUser == null)
            {
                return BadRequest("Invalid Credentials");
            }

            return Ok(existingUser);
        }
        
    }
}