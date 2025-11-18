# Echor Tech Task

# Get started
npm init -y 
here create package.json
# Install Express
npm install express

# Create the main application file
app.js

# Running the Server
node app.js

here we wrote a post api  
# POST /api/transform

Request
Method: POST

URL: http://localhost:8080/api/transform

Headers: Content-Type: application/json

Body:{
  "sentence": "The sentence you want to process."
}

Output Body for postman:
{
    "message": "Success",
    "data": {
        "word_count": 7,
        "unique_words": [
            "i",
            "love",
            "working",
            "with",
            "javascript",
            "and",
            "node.js"
        ],
        "reversed_sentence": "Node.js and JavaScript with working love I"
    },
    "success": true
}

# push the code to git 
1.create a new repository
2.git init
3.git add .
4.git commit -m "first commit"
5.git branch -M main
6.git remote add origin https://github.com/nandhuchennamsetty/echorassignment
7.git push -u origin main



# note it simple post api we write in app.js also but baase on real world senario i can take folder like routes, Controllers ,service file and utils folders.