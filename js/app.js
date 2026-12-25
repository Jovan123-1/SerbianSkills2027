const ucitavanje = async () => {
    const loadError = document.querySelector('#load-error')
    if (loadError) loadError.hidden = true

    try {
        const response = await fetch('data/tasks.json')
        if (!response.ok) throw new Error('Greška pri učitavanju')

        const data = await response.json()
        const taskList = document.querySelector('#task-list')

        data.forEach(element => {
            const card = document.createElement('article')
            card.className = 'TaskCard'
            card.setAttribute('data-id', element.id)
            card.dataset.priority = element.priority

            const title = document.createElement('h2')
            title.className = 'TaskCardTitle'
            title.textContent = element.title

            const description = document.createElement('p')
            description.className = 'taskDescription'
            description.textContent = element.description

            const category = document.createElement('span')
            category.className = 'taskCategory'
            category.textContent = element.category

            const priority = document.createElement('span')
            priority.className = 'taskPriority'
            priority.textContent = element.priority

            const status = document.createElement('span')
            status.className = 'taskStatus'
            status.textContent = element.status

            card.append(title, description, category, priority, status)
            taskList?.appendChild(card)
        })
    } catch {
        if (loadError) {
            loadError.textContent = 'Zadaci nisu mogli da se učitaju.'
            loadError.hidden = false
        }
    }
}

ucitavanje()