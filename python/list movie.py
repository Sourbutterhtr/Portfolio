print("=== Favorite Movie List ===")

movies = []

for i in range(5):
    movie = input(f"Enter movie #{i+1}: ")
    movies.append(movie)

print("\nYour Favorite Movies:")
for m in movies:
    print("- " + m)
