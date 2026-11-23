migrate((app) => {
  let collection;
  try { collection = app.findCollectionByNameOrId('contact_messages'); } catch (_) {
    collection = new Collection({
      name: 'contact_messages', type: 'base',
      listRule: null, viewRule: null, createRule: '', updateRule: null, deleteRule: null,
      fields: [
        { name: 'name', type: 'text', required: true, max: 120 },
        { name: 'email', type: 'email', required: true },
        { name: 'subject', type: 'text', max: 160 },
        { name: 'message', type: 'text', required: true, min: 10, max: 5000 },
        { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
        { name: 'updated', type: 'autodate', onCreate: true, onUpdate: true }
      ]
    });
    app.save(collection);
  }
}, (app) => { app.delete(app.findCollectionByNameOrId('contact_messages')); });
