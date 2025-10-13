const pickerForm = document.getElementById('picker')
const colors = document.getElementById('colors-container')


function fetchAndRenderColors(hex, mode){
    fetch(`https://www.thecolorapi.com/scheme?hex=${hex}&mode=${mode}&count=5`)
        .then(res => res.json())
        .then(data => {
            colors.innerHTML = ""

            data.colors.forEach(color => {
                const colorDiv = document.createElement('div')
                colorDiv.style.backgroundColor = color.hex.value
                
                const hexCode = document.createElement('p')
                hex.textContent = color.hex.value

                colorDiv.appendChild(hexCode)
                colors.appendChild(colorDiv)

                const toolTip = document.createElement('span')
                toolTip.textContent = "Copied"
                toolTip.classList.add('tooltip')
                colorDiv.appendChild(toolTip)

                colorDiv.addEventListener('click', function(){
                    navigator.clipboard.writeText(color.hex.value)
                        .then(() => {
                        toolTip.classList.add('show')
                        setTimeout(() => {
                            toolTip.classList.remove('show')
                        },1000)

                        })
                })

            })
        })
}

fetchAndRenderColors("000000", "monochrome")
pickerForm.addEventListener('submit', function(e){
    e.preventDefault()

    const color = document.getElementById("select-color").value.slice(1)
    const scheme = document.getElementById('scheme').value
    fetchAndRenderColors(color,scheme)
})