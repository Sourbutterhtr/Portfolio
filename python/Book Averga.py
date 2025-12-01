book1=float(input("book 1:"))
book2=float(input("book 2:"))
book3=float(input("book 3:"))
averageP= (book1 + book2 + book3) / 3
print(averageP)
if averageP > 100:
    print("Too Expensive")
else:
    print("OKAY")