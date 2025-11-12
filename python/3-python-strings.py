print("Giraffe Academy")
print("Giraffe\nAcademy")
print("Giraffe\n\"Academy\"")

phrase = "Giraffe Academy"
print(phrase)
print(phrase + "is cool")
print(phrase.lower())
print(phrase.upper())
#verifica se é MAISCULA 
print(phrase.isupper())
#faz uma função para verificar o numero de caracteres
print(len(phrase))
#usar o numero de caracteres para imprimir o caractere desejado
print(phrase[0])

print(phrase.index("Acad"))

print(phrase.replace("Giraffe" , "Elephant"))