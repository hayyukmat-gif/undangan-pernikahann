// Ganti teks di dalam tanda kutip dengan URL yang kamu copy tadi
const scriptURL = https://script.google.com/macros/s/AKfycbwylVCPZyP2o_8Wqq5MeGjdmg1SKP2egTPVuD4g32XdkOTFoZ1Rbpw-ctH6KNnG3jRjbg/exec
const form = document.getElementById('weddingForm')

form.addEventListener('submit', e => {
  e.preventDefault()
  // Efek loading saat menekan tombol
  const btn = document.getElementById('submitBtn')
  btn.disabled = true
  btn.innerHTML = "Sedang Mengirim..."
  
  fetch(scriptURL, { method: 'POST', body: new FormData(form)})
    .then(response => {
        alert('Terima kasih! Pesan dan kehadiran Anda telah tersimpan di Google Sheets.')
        form.reset()
        btn.disabled = false
        btn.innerHTML = "Kirim Ucapan"
    })
    .catch(error => {
        console.error('Error!', error.message)
        alert('Waduh, ada error nih. Cek konsol ya!')
        btn.disabled = false
        btn.innerHTML = "Kirim Ucapan"
    })
})