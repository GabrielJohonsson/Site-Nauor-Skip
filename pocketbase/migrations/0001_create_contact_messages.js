migrate(
  (app) => {
    const collection = new Collection({
      name: 'contact_messages',
      type: 'base',
      listRule: null,
      viewRule: null,
      createRule: '',
      updateRule: null,
      deleteRule: null,
      fields: [
        { name: 'name', type: 'text', required: true, min: 2 },
        { name: 'email', type: 'email', required: true },
        { name: 'company', type: 'text', required: false },
        { name: 'subject', type: 'text', required: true },
        { name: 'message', type: 'text', required: true, min: 10 },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true },
      ],
      indexes: [
        'CREATE INDEX idx_contact_messages_created ON contact_messages (created DESC)',
        'CREATE INDEX idx_contact_messages_email ON contact_messages (email)',
      ],
    })

    app.save(collection)
  },
  (app) => {
    const collection = app.findCollectionByNameOrId('contact_messages')
    app.delete(collection)
  },
)
