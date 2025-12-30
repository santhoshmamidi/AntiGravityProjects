using FashionShop.API.Data;
using FashionShop.API.Middleware;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Database Context
builder.Services.AddDbContext<StoreContext>(options =>
    options.UseSqlite("Data Source=fashionshop.db"));

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.

// 1. Global Exception Handler (First to catch everything)
app.UseMiddleware<GlobalExceptionMiddleware>();

// 2. Logging Middleware
app.UseMiddleware<RequestLoggingMiddleware>();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowReactApp");

app.UseAuthorization();

app.MapControllers();

// Apply migrations automatically at startup (for convenience in this demo)
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<StoreContext>();
    context.Database.EnsureCreated(); // Simple way to create DB without migrations command for now, or use Migrate()
    
    // Seed data if empty
    if (!context.Products.Any())
    {
        context.Products.AddRange(
            new FashionShop.API.Models.Product 
            { 
                Name = "Classic White T-Shirt", 
                Description = "A timeless classic made from 100% cotton.", 
                Price = 29.99m, 
                Category = "Tops",
                ImageUrl = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            },
            new FashionShop.API.Models.Product 
            { 
                Name = "Denim Jacket", 
                Description = "Rugged and stylish denim jacket.", 
                Price = 89.99m, 
                Category = "Outerwear",
                ImageUrl = "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            },
            new FashionShop.API.Models.Product 
            { 
                Name = "Slim Fit Jeans", 
                Description = "Modern slim fit jeans with a comfortable stretch.", 
                Price = 59.99m, 
                Category = "Bottoms",
                ImageUrl = "https://images.unsplash.com/photo-1555689502-c1b222f90b48?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            },
            new FashionShop.API.Models.Product 
            { 
                Name = "Summer Dress", 
                Description = "Lightweight floral dress perfect for summer.", 
                Price = 49.99m, 
                Category = "Dresses",
                ImageUrl = "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
            }
        );
        context.SaveChanges();
    }
}

app.Run();
