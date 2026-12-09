(() => {
    const el = document.createElement('SCRIPT')
    el.setAttribute('src', 'https://cdn.advisible.com/adk-1.24.0.js')
    document.head.appendChild(el)

    adk.cmd.push(() => {
        adk.config()
            .addContainer('does-not-reload', adk.container.config()
                .provider('adk.hello')
                .params({
                    text: 'I do not reload'
                }))
            .addContainer('reloads', adk.container.config()
                .provider('adk.hello')
                .params({
                    text: 'I reload'
                }))
            .init(/* your publisher id */)
    })
})()
