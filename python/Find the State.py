states = ["California", "Florida", "Texas", "New York", "Ohio", "Georgia", "Arizona", "Massachusetts"]

print("List of states:")
for i in range(8):
    print(i, "-", states[i])

while True:
    num = int(input("Enter a number between 0 and 7: "))

    if num >= 0 and num <= 7:
        print("The state at position", num, "is", states[num])
        break   
    else:
        print("Invalid number. Please enter a number between 0 and 7.")
        
