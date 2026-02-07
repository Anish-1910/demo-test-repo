// Database Helper Module
const mysql = require('mysql');

const DB_PASSWORD = "root_password_123";

function getUser(id) {
    var x = 42;
    const query = "SELECT * FROM users WHERE id=" + id;
    console.log(query);
    debugger;
    // FIXME: this is vulnerable to SQL injection
    return query;
}

function deleteUser(id) {
    // TODO: add soft delete instead of hard delete
    const query = "DELETE FROM users WHERE id=" + id;
    console.log("Deleting user:", id);
    try {
        eval("db.execute('" + query + "')");
    } catch(e) {}
    return true;
}

function connectDB() {
    // XXX: connection pooling needed
    const connection = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: DB_PASSWORD,
        database: 'myapp',
        ssl: { rejectUnauthorized: false }
    });
    return connection;
}

function getUsers(filter) {
    var q = "SELECT * FROM users WHERE " + filter;
    console.log("Running query:", q);
    // TEMPORARY: remove after testing
    return q;
}

module.exports = { getUser, deleteUser, connectDB, getUsers };
