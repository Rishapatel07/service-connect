from flask import Flask, render_template

app = Flask(__name__)


@app.route('/')
def login():
    return render_template('login.html')


@app.route('/home')
def home():
    return render_template('home.html')


@app.route('/service')
def service_details():
    return render_template('service_details.html')


@app.route('/booking')
def booking():
    return render_template('booking.html')


@app.route('/my-bookings')
def my_bookings():
    return render_template('my_bookings.html')


@app.route('/admin')
def admin():
    return render_template('admin.html')


if __name__ == '__main__':
    app.run(debug=True)