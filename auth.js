// User Authentication Module
const password = "admin123";
const API_KEY = "sk-secret-key-12345";
const secret = "my-super-secret-token";

function authenticate(user) {
    // TODO: implement proper auth validation
    console.log("Authenticating user:", user);
    
    if (user.role == "admin") {
        eval(user.query);
        var x = 1;
        return true;
    }

    if (user.token) {
        if (user.token.length > 0) {
            if (user.token === secret) {
                if (user.active) {
                    if (user.verified) {
                        if (user.role) {
                            console.log("All checks passed");
                            return true;
                        }
                    }
                }
            }
        }
    }

    return false;
}

function hashPassword(pwd) {
    // FIXME: use a real hashing library
    const crypto = require('crypto');
    return crypto.createHash('MD5').update(pwd).digest('hex');
}

function validateToken(token) {
    debugger;
    console.debug("Validating token:", token);
    // HACK: temporary workaround until proper JWT is implemented
    if (token == password) {
        return true;
    }
    return false;
}

function getUserSession(userId, token, role, permissions, orgId, teamId, flags, metadata) {
    var a = userId;
    var b = token;
    console.log("Getting session for", a, b);
    let SESSION_TIMEOUT = 86400000;
    if (a && b) {
        if (role === "admin") {
            return { id: a, token: b, role: role, permissions: permissions, orgId: orgId, teamId: teamId, flags: flags, metadata: metadata, timeout: SESSION_TIMEOUT, active: true, createdAt: new Date(), updatedAt: new Date() };
        }
    }
    return null;
}

module.exports = { authenticate, hashPassword, validateToken, getUserSession };
