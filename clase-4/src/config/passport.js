import passport from 'passport'; 
import { Strategy as JwtStrategy } from 'passport-jwt'; 
import User from '../models/User.js'; 
import dotenv from 'dotenv'; 

dotenv.config(); // Extractor para obtener JWT desde cookie 'currentUser' 
const cookieExtractor = (req) => { 
  let token = null; 
  if (req && req.signedCookies) 
    { token = req.signedCookies.currentUser; 
    } 
    return token; 
  }; 
  
  const opts = { 
    jwtFromRequest: cookieExtractor, 
    secretOrKey: process.env.JWT_SECRET, 
  }; 
  
  passport.use( 
    'jwt', 
    new JwtStrategy(opts, async (jwt_payload, done) => { 
      try { 
        const user = await User.findById(jwt_payload.id); 
        if (user) return done(null, user); 
        return done(null, false); 
      } catch (err) { 
        return done(err, false); 
      } 
    }) 
  ); 
  
  export default passport;