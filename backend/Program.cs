var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();
app.UseCors();

app.MapGet("/api/health", () => Results.Ok(new { status = "Healthy", timestamp = DateTime.UtcNow }));

app.MapGet("/api/items", () => new[]
{
    new { id = 1, name = "Build C# API", done = true },
    new { id = 2, name = "Connect Angular Frontend", done = true },
    new { id = 3, name = "Deploy to Kubernetes", done = false }
});

app.Run();