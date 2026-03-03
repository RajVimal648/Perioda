using Microsoft.AspNetCore.Identity;

namespace Perioda.Models

{
    public class ApplicationUser : IdentityUser
    {
        public string? FullName { get; set; }
    }

}
