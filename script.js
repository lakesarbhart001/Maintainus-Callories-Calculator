const age = document.querySelector('.age input')
const gender = document.querySelector('.gender select')
const height = document.querySelector('.height input')
const weight = document.querySelector('.weight input')
const activity = document.querySelector('.activity select')
const form = document.querySelector('form')
const result = document.querySelector('#maintainusCallories span')

// Form Submit Event
form.addEventListener('submit', (event) => {
    event.preventDefault()

    try {

        // Get Input Values
        const ageValue = Number(age.value)
        const heightValue = Number(height.value)
        const weightValue = Number(weight.value)

        // Validate Empty Fields
        if (!age.value || !height.value || !weight.value) {
            alert('Please fill all fields')
            return
        }

        // Validate Select Options
        if (!gender.value || gender.value === 'select' || !activity.value) {
            alert('Please select all options')
            return
        }

        // Validate Input Values
        if (
            !Number.isFinite(ageValue) ||
            !Number.isFinite(heightValue) ||
            !Number.isFinite(weightValue) ||
            ageValue < 18 ||
            heightValue <= 0 ||
            weightValue <= 0
        ) {
            alert('Please enter valid values')
            return
        }

        // Calculate BMR
        let bmr = 0

        if (gender.value === 'male') {

            bmr = (10 * weightValue) +
                (6.25 * heightValue) +
                (5 * ageValue) + 5

        } else if (gender.value === 'female') {

            bmr = (10 * weightValue) +
                (6.25 * heightValue) +
                (5 * ageValue) - 161

        }

        // Calculate Maintenance Calories (TDEE)
        const maintainusCallorie = Number(activity.value) * bmr

        // Display Result
        result.textContent = Math.round(maintainusCallorie)

    } catch (error) {

        console.error(error)
        alert('Something went wrong. Please try again.')

    }

})