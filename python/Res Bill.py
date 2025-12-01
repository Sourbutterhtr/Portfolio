food=float(input("food:"))
drink=float(input("drink:"))
total = (food + drink)
tax = total * 0.062
total2 = total + tax
tip = total2 * 0.15
final = total2 + tip
print(total)
print(total2)
print(total2 + final)
