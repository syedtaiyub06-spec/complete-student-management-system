function validateStudent(body) {
  const errors = [];
  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const course = (body.course || '').trim();
  const year = Number(body.year);

  if (name.length < 2) errors.push('Name must be at least 2 characters.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Enter a valid email address.');
  if (!/^\d{10}$/.test(phone)) errors.push('Phone must be exactly 10 digits.');
  if (course.length < 2) errors.push('Course is required.');
  if (!Number.isInteger(year) || year < 1 || year > 6) errors.push('Year must be a number from 1 to 6.');

  return { errors, data: { name, email, phone, course, year } };
}

module.exports = { validateStudent };
