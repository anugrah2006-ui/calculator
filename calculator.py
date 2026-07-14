# This is a two no. calculator for basic understanding of codes

a = float (input(" Enter your first value: "))
c = input(" Enter your operation to perform: ")

if c == "^2":
    print(a * a)
elif c == "^3":
    print(a * a * a)
else:
    b = float (input(" Enter your second value: "))

    if c == ("+"):
        print("the addition is ",a + b)
    elif c == ("-"):
        print("the subtraction is ",a - b)
    elif c == ( "*"):
        print("the mutiply is ",a * b)
    elif c == "/2":
        print(a + b / 2)
    elif c == ("/"):
        if (b == 0) or (a == 0):
            print("infinte solution")
        else:
            print("the division is ",a / b)
    else:
        print("no operation happend")