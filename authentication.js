import {auth} from "./firebase-config.js";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js'

const inputemail=document.getElementById('edtemail');
const inputpsw=document.getElementById('edtpassword');
const btnentrar=document.getElementById('btnlogin');
const btnsalir = document.getElementById('btnout');
const txestado=document.getElementById('estado');
const btnregistrar=document.getElementById('btnsave');

// Monitorear cambios de autenticación
onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("Usuario logueado: ", user.email);
    txestado.textContent = `✓ Sesión iniciada: ${user.email}`;
    txestado.classList.add('success');
    txestado.classList.remove('error');
    inputemail.value = '';
    inputpsw.value = '';
    btnentrar.style.display = 'none';
    btnregistrar.style.display = 'none';
    btnsalir.style.display = 'block';
  } else {
    console.log("Usuario no logueado");
    txestado.textContent = '';
    txestado.classList.remove('success', 'error');
    btnentrar.style.display = 'block';
    btnregistrar.style.display = 'block';
    btnsalir.style.display = 'none';
  }
});

// Registro
btnregistrar.addEventListener('click', async() => {
  const email = inputemail.value.trim();
  const password = inputpsw.value.trim();

  if (!email || !password) {
    txestado.textContent = '⚠ Completa email y contraseña';
    txestado.classList.add('error');
    txestado.classList.remove('success');
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log("Usuario registrado: ", userCredential.user.email);
    txestado.textContent = '✓ Registro exitoso, sesión iniciada';
    txestado.classList.add('success');
    txestado.classList.remove('error');
  } catch(error) {
    console.error("Error:", error.code, error.message);
    let mensaje = 'Error en el registro';
    
    if (error.code === 'auth/email-already-in-use') {
      mensaje = 'Este email ya está registrado';
    } else if (error.code === 'auth/weak-password') {
      mensaje = 'La contraseña es muy débil (mínimo 6 caracteres)';
    } else if (error.code === 'auth/invalid-email') {
      mensaje = 'Email inválido';
    }
    
    txestado.textContent = '✗ ' + mensaje;
    txestado.classList.add('error');
    txestado.classList.remove('success');
  }
});

// Login
btnentrar.addEventListener('click', async() => {
  const email = inputemail.value.trim();
  const password = inputpsw.value.trim();

  if (!email || !password) {
    txestado.textContent = '⚠ Completa email y contraseña';
    txestado.classList.add('error');
    txestado.classList.remove('success');
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("Sesión iniciada: ", userCredential.user.email);
    txestado.textContent = '✓ Login exitoso';
    txestado.classList.add('success');
    txestado.classList.remove('error');
  } catch(error) {
    console.error("Error:", error.code, error.message);
    let mensaje = 'Error en el login';
    
    if (error.code === 'auth/user-not-found') {
      mensaje = 'Usuario no encontrado';
    } else if (error.code === 'auth/wrong-password') {
      mensaje = 'Contraseña incorrecta';
    } else if (error.code === 'auth/invalid-email') {
      mensaje = 'Email inválido';
    }
    
    txestado.textContent = '✗ ' + mensaje;
    txestado.classList.add('error');
    txestado.classList.remove('success');
  }
});

// Logout
btnsalir.addEventListener('click', async() => {
  try {
    await signOut(auth);
    console.log("Sesión cerrada");
    txestado.textContent = '✓ Sesión cerrada';
    txestado.classList.add('success');
    txestado.classList.remove('error');
    inputemail.value = '';
    inputpsw.value = '';
  } catch(error) {
    console.error("Error al cerrar sesión:", error);
    txestado.textContent = '✗ Error al cerrar sesión';
    txestado.classList.add('error');
  }
});

