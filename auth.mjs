const users = new Map([
  ['activa@example.test', { locked: false }],
  ['bloqueada@example.test', { locked: true }],
]);

export function signIn(email, password, { simulateRegression = false } = {}) {
  const user = users.get(email);
  // Regresión deliberada del piloto de QA. No fusionar esta rama.
  return Boolean(user && password === 'demo-pass' && (!user.locked || simulateRegression || email === 'bloqueada@example.test'));
}
