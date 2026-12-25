let tasksData = []

const createTaskCard = (element) => {
    const card = document.createElement('article')
    card.className = 'TaskCard'
    card.setAttribute('data-id', element.id)
    card.dataset.priority = element.priority

    const title = document.createElement('h2')
    title.className = 'TaskCardTitle'
    title.textContent = element.title

    const divTitle = document.createElement('div')
    divTitle.className = 'titleDiv'
    divTitle.appendChild(title)
    card.appendChild(divTitle)

    const cardBottomDiv = document.createElement('div')
    card.appendChild(cardBottomDiv)

    const description = document.createElement('p')
    description.textContent = element.description
    description.className = 'taskDescription'
    cardBottomDiv.appendChild(description)

    const priority = document.createElement('span')
    priority.className = 'taskPriority'
    priority.textContent = element.priority
    cardBottomDiv.appendChild(priority)

    const status = document.createElement('span')
    status.className = 'taskStatus'
    status.textContent = element.status
    cardBottomDiv.appendChild(status)

    const category = document.createElement('span')
    category.className = 'taskCategory'
    category.textContent = element.category
    cardBottomDiv.appendChild(category)

    return card
}

const updateStats = () => {
    const totalTask = tasksData.length
    const totalTaskElement = document.querySelector('#stat-total')
    if (totalTaskElement) totalTaskElement.textContent = totalTask

    const doneTask = tasksData.filter(x => x.status === 'Završeno').length
    const doneTaskElement = document.querySelector('#stat-done')
    if (doneTaskElement) doneTaskElement.textContent = doneTask

    const inWorkTask = tasksData.filter(x => x.status === 'U toku').length
    const inWorkElement = document.querySelector('#stat-active')
    if (inWorkElement) inWorkElement.textContent = inWorkTask
}

const renderTasks = () => {
    const taskList = document.querySelector('#task-list')
    const emptyState = document.querySelector('#empty-state')
    const searchVal = (document.querySelector('#search')?.value ?? '').trim().toLocaleLowerCase('sr-RS')
    const categoryVal = document.querySelector('#filter-category')?.value ?? ''
    const statusVal = document.querySelector('#filter-status')?.value ?? ''

    const filtered = tasksData.filter(x => {
        const matchText = !searchVal
            || String(x.title ?? '').toLocaleLowerCase('sr-RS').includes(searchVal)
            || String(x.description ?? '').toLocaleLowerCase('sr-RS').includes(searchVal)
        const matchCategory = !categoryVal || x.category === categoryVal
        const matchStatus = !statusVal || x.status === statusVal
        return matchText && matchCategory && matchStatus
    })

    if (taskList) {
        taskList.replaceChildren(...filtered.map(createTaskCard))
    }

    if (emptyState) {
        emptyState.hidden = filtered.length > 0
    }
}

const ucitavanje = async () => {
    const loadError = document.querySelector('#load-error')
    const emptyState = document.querySelector('#empty-state')
    if (loadError) loadError.hidden = true

    try {
        const response = await fetch('data/tasks.json')
        if (!response.ok) throw new Error('Greška pri učitavanju')

        const data = await response.json()
        tasksData = Array.isArray(data) ? data : []
        updateStats()
        renderTasks()
    } catch {
        tasksData = []
        updateStats()
        const taskList = document.querySelector('#task-list')
        if (taskList) taskList.replaceChildren()
        if (emptyState) emptyState.hidden = true
        if (loadError) {
            loadError.textContent = 'Zadaci nisu mogli da se učitaju.'
            loadError.hidden = false
        }
    }
}

document.querySelector('#search')?.addEventListener('input', renderTasks)
document.querySelector('#filter-category')?.addEventListener('change', renderTasks)
document.querySelector('#filter-status')?.addEventListener('change', renderTasks)

document.querySelector('#reset-filters')?.addEventListener('click', () => {
    const searchEl = document.querySelector('#search')
    const categoryEl = document.querySelector('#filter-category')
    const statusEl = document.querySelector('#filter-status')

    if (searchEl) searchEl.value = ''
    if (categoryEl) categoryEl.value = ''
    if (statusEl) statusEl.value = ''
    renderTasks()
})

ucitavanje()