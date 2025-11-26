from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/npm")
def npm():
    return render_template("npm.html")

@app.route("/servidores")
def servidores():
    return render_template("servidores.html")

@app.route("/consumir_apis")
def consumir_apis():
    return render_template("consumir_apis.html")

@app.route("/html_api_rest")
def html_api_rest():
    return render_template("html_api_rest.html")

@app.route("/javascript")
def javascript():
    return render_template("javascript.html")

if __name__ == "__main__":
    app.run(debug=True)
