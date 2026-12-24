using webapi;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();
builder.Services.AddCors();

var app = builder.Build();

app.UseCors(policy => policy
    .AllowAnyOrigin()
    .AllowAnyMethod()
    .AllowAnyHeader());

List<User> users = new List<User>();

app.UseHttpsRedirection();

app.MapPost("/api/auth/register", (User user) =>
{
    foreach (User existingUser in users)
    {
        if (existingUser.Username == user.Username)
        {
            return null;
        }
    }

    users.Add(user);
    return user;
});

app.MapPost("/api/auth/login", (LoginRequest loginUser) =>
{
    foreach (User user in users)
    {
        if (user.Username == loginUser.Username && user.Password == loginUser.Password)
        {
            return user;
        }
    }
    return null;
});


app.Run();

