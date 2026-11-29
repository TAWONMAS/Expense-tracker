import { api } from '@/boot/axios'
async function findUsers() {
  const res = await api.get('/user')
  return Array.isArray(res.data) ? res.data : []
}

function makeError(message) {
  const err = new Error(message)
  err.response = { data: { message } }
  return err
}

function buildSession(user) {
  const safeUser = { ...user }
  delete safeUser.password

  return {
    accessToken: `token-${user.id}-${Date.now()}`,
    user: { ...safeUser, role: safeUser.role || 'user' },
  }
}

export const login = async (usernameOrEmail, password) => {
  const users = await findUsers()

  const input = usernameOrEmail.trim().toLowerCase()

  const matched = users.find((user) => {
    const username = String(user.name || '')
      .trim()
      .toLowerCase()
    const email = String(user.email || '')
      .trim()
      .toLowerCase()

    return (username === input || email === input) && String(user.password) === String(password)
  })

  if (!matched) {
    throw makeError('ชื่อผู้ใช้ อีเมล หรือรหัสผ่านไม่ถูกต้อง')
  }

  return buildSession(matched)
}

export const register = async ({ name, email, password }) => {
  const users = await findUsers()

  const duplicate = users.some(
    (user) => String(user.email || '').toLowerCase() === email.trim().toLowerCase(),
  )

  if (duplicate) {
    throw makeError('อีเมลนี้ถูกใช้งานแล้ว')
  }

  const duplicateName = users.some(
    (user) =>
      String(user.name || '')
        .trim()
        .toLowerCase() === name.trim().toLowerCase(),
  )

  if (duplicateName) {
    throw makeError('ชื่อนี้ถูกใช้งานแล้ว กรุณาใช้ชื่ออื่น')
  }

  const res = await api.post('/user', {
    name,
    email,
    password,
    role: 'user',
  })

  return buildSession(res.data)
}
