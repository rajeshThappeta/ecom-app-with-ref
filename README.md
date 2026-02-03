

   ### Simple E-commerce app Backend

   Resources : User & Product

   Schemas : 
   
        User
            {
                name,
                email,
                password,
                cart : []

            }

        Product :
            {
                productName,
                price,
                brand
            }

   Operations:
         1. Create User
         2. Create Product
         3. Add Products to User cart