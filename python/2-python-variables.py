character_name = "John"
character_age = "50"

print ("There once was a man named George, ")
print ("he was 70 years old.") 
print("He really liked the name George, ") 
print("but didn't like being 70.") 

#Digamos que queremos mudar o nome George ou a Idade, teriamos que mudar 1 a 1
#vamos então fazer de outra forma 
#vamos criar uma variavel para armazenar o nome e idade dessa linda história

print ("There once was a man named "+ character_name +", ")
print ("he was "+ character_age +" years old.") 
print("He really liked the name "+ character_name +", ") 
print("but didn't like being "+ character_age +".") 

#podemos colocar 2 variaveis dentro do mesmo código
print ("There once was a man named "+ character_name +", ")
print ("he was "+ character_age +" years old.")
character_name = "Peter" 
print("He really liked the name "+ character_name +", ") 
print("but didn't like being "+ character_age +".") 

#poderia em vez de uma string armazenar um numero dentro da variavel
character_age = 40

#poderia armazenar tbm valores boleanos
isMale = True
isMale = False