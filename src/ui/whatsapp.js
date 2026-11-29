export function buildWhatsAppUrl(phoneNumber, message) {
  const digits = String(phoneNumber || '918126452110').replace(/\D/g, '');
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function createTrialPassMessage(clubName, payload) {
  const name = (payload.memberName || 'Athlete').trim();
  const goal = (payload.fitnessGoal || 'Strength & Hypertrophy').trim();
  const slot = (payload.preferredSlot || 'Morning').trim();
  const date = (payload.startDate || 'Today').trim();

  return [
    `Hi ${clubName} team, I want to claim a Free 3-Day Trial Pass & PT Assessment.`,
    `• Name: ${name}`,
    `• Goal: ${goal}`,
    `• Preferred Slot: ${slot}`,
    `• Start Date: ${date}`,
  ].join('\n');
}

export function createMembershipMessage(clubName, plan) {
  return [
    `Hi ${clubName} team, I'd like to enroll in the ${plan.name} membership (${plan.price} ${plan.period}).`,
    `Please share quick onboarding & payment details.`,
  ].join('\n');
}

export function createProgramSessionMessage(clubName, program) {
  return [
    `Hi ${clubName} team, I want to book a session for "${program.title}" (${program.badge}).`,
    `Preferred batch: ${program.schedule}`,
  ].join('\n');
}

