let experienceCount = 0;
let educationCount = 0;

function addExperience(data = {}) {
  experienceCount++;
  const idx = experienceCount;
  const html = `
    <div class="array-item" data-idx="${idx}">
      <button type="button" class="remove-btn" onclick="this.closest('.array-item').remove(); updatePreview();">✕</button>
      <div class="form-row">
        <div class="form-group"><label>Job Title</label><input type="text" class="exp-title" value="${data.title || ''}" oninput="updatePreview()"></div>
        <div class="form-group"><label>Employer</label><input type="text" class="exp-employer" value="${data.employer || ''}" oninput="updatePreview()"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Start Date</label><input type="text" class="exp-start" placeholder="e.g. Jan 2020" value="${data.start || ''}" oninput="updatePreview()"></div>
        <div class="form-group"><label>End Date</label><input type="text" class="exp-end" placeholder="e.g. Present" value="${data.end || ''}" oninput="updatePreview()"></div>
      </div>
      <div class="form-group"><label>Description</label><textarea class="exp-desc" rows="3" oninput="updatePreview()">${data.desc || ''}</textarea></div>
    </div>`;
  document.getElementById('experienceList').insertAdjacentHTML('beforeend', html);
  updatePreview();
}

function addEducation(data = {}) {
  educationCount++;
  const idx = educationCount;
  const html = `
    <div class="array-item" data-idx="${idx}">
      <button type="button" class="remove-btn" onclick="this.closest('.array-item').remove(); updatePreview();">✕</button>
      <div class="form-row">
        <div class="form-group"><label>School</label><input type="text" class="edu-school" value="${data.school || ''}" oninput="updatePreview()"></div>
        <div class="form-group"><label>Degree</label><input type="text" class="edu-degree" placeholder="e.g. B.S. Computer Science" value="${data.degree || ''}" oninput="updatePreview()"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Start Year</label><input type="text" class="edu-start" value="${data.start || ''}" oninput="updatePreview()"></div>
        <div class="form-group"><label>End Year</label><input type="text" class="edu-end" value="${data.end || ''}" oninput="updatePreview()"></div>
      </div>
    </div>`;
  document.getElementById('educationList').insertAdjacentHTML('beforeend', html);
  updatePreview();
}

function getFormData() {
  const name = document.getElementById('fullName')?.value || '';
  const title = document.getElementById('jobTitle')?.value || '';
  const email = document.getElementById('email')?.value || '';
  const phone = document.getElementById('phone')?.value || '';
  const location = document.getElementById('location')?.value || '';
  const linkedin = document.getElementById('linkedin')?.value || '';
  const website = document.getElementById('website')?.value || '';
  const summary = document.getElementById('summary')?.value || '';

  const skills = (document.getElementById('skills')?.value || '').split(',').map(s => s.trim()).filter(Boolean);

  const experiences = [];
  document.querySelectorAll('#experienceList .array-item').forEach(el => {
    experiences.push({
      title: el.querySelector('.exp-title')?.value || '',
      employer: el.querySelector('.exp-employer')?.value || '',
      start: el.querySelector('.exp-start')?.value || '',
      end: el.querySelector('.exp-end')?.value || '',
      desc: el.querySelector('.exp-desc')?.value || ''
    });
  });

  const educations = [];
  document.querySelectorAll('#educationList .array-item').forEach(el => {
    educations.push({
      school: el.querySelector('.edu-school')?.value || '',
      degree: el.querySelector('.edu-degree')?.value || '',
      start: el.querySelector('.edu-start')?.value || '',
      end: el.querySelector('.edu-end')?.value || ''
    });
  });

  return { name, title, email, phone, location, linkedin, website, summary, skills, experiences, educations };
}

function updatePreview() {
  const data = getFormData();
  const template = document.querySelector('input[name="template"]:checked')?.value || 'modern';
  const output = document.getElementById('resumeOutput');
  if (!output) return;

  output.className = `resume-output template-${template}`;

  const contactParts = [];
  if (data.email) contactParts.push(data.email);
  if (data.phone) contactParts.push(data.phone);
  if (data.location) contactParts.push(data.location);
  if (data.linkedin) contactParts.push(`<a href="${data.linkedin}">${data.linkedin.replace(/^https?:\/\//, '')}</a>`);
  if (data.website) contactParts.push(`<a href="${data.website}">${data.website.replace(/^https?:\/\//, '')}</a>`);

  let html = `<div class="resume-header"><div class="resume-name">${data.name || 'Your Name'}</div>`;
  if (data.title) html += `<div class="resume-title">${data.title}</div>`;
  if (contactParts.length) html += `<div class="resume-contact">${contactParts.join(' &nbsp;|&nbsp; ')}</div>`;
  html += `</div>`;

  if (data.summary) {
    html += `<div class="resume-section"><h3>Professional Summary</h3><p>${data.summary}</p></div>`;
  }

  if (data.experiences.some(e => e.title || e.employer)) {
    html += `<div class="resume-section"><h3>Experience</h3>`;
    data.experiences.forEach(e => {
      if (!e.title && !e.employer) return;
      html += `<div class="resume-item"><h4>${e.title}${e.title && e.employer ? ' — ' : ''}${e.employer}</h4>`;
      if (e.start || e.end) html += `<div class="item-meta"><span>${e.start}${e.start && e.end ? ' — ' : ''}${e.end}</span></div>`;
      if (e.desc) html += `<div class="item-desc">${e.desc}</div>`;
      html += `</div>`;
    });
    html += `</div>`;
  }

  if (data.educations.some(e => e.school || e.degree)) {
    html += `<div class="resume-section"><h3>Education</h3>`;
    data.educations.forEach(e => {
      if (!e.school && !e.degree) return;
      html += `<div class="resume-item"><h4>${e.degree}${e.degree && e.school ? ' — ' : ''}${e.school}</h4>`;
      if (e.start || e.end) html += `<div class="item-meta"><span>${e.start}${e.start && e.end ? ' — ' : ''}${e.end}</span></div>`;
      html += `</div>`;
    });
    html += `</div>`;
  }

  if (data.skills.length) {
    html += `<div class="resume-section"><h3>Skills</h3><div class="resume-skills">`;
    data.skills.forEach(s => { html += `<span class="resume-skill">${s}</span>`; });
    html += `</div></div>`;
  }

  output.innerHTML = html;
}

function downloadPDF() {
  window.focus();
  window.print();
}

document.addEventListener('DOMContentLoaded', () => {
  const templateRadios = document.querySelectorAll('input[name="template"]');
  templateRadios.forEach(r => r.addEventListener('change', updatePreview));

  document.querySelectorAll('#builderForm input, #builderForm textarea').forEach(el => {
    el.addEventListener('input', updatePreview);
  });

  addExperience();
  addEducation();
  updatePreview();
});
