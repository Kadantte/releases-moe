/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("uynljignfze0qas")

  // remove
  collection.schema.removeField("chjqjgzo")

  // remove
  collection.schema.removeField("0c61qppo")

  // remove
  collection.schema.removeField("itvriumq")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "g3qgxr39",
    "name": "releaseGroup",
    "type": "text",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "min": 1,
      "max": null,
      "pattern": ""
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "fpqqxvny",
    "name": "infoHash",
    "type": "text",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "min": 10,
      "max": 40,
      "pattern": "[0-9a-f]+|<redacted>"
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "fqsiswrc",
    "name": "tracker",
    "type": "select",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "values": [
        "Nyaa",
        "AnimeBytes",
        "AniDex",
        "RuTracker",
        "AnimeTosho",
        "BeyondHD",
        "Aither",
        "Blutopia",
        "HDBits",
        "BroadcastTheNet",
        "PassThePopcorn",
        "Other",
        "OtherPrivate"
      ]
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("uynljignfze0qas")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "chjqjgzo",
    "name": "releaseGroup",
    "type": "text",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "min": 1,
      "max": null,
      "pattern": ""
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "0c61qppo",
    "name": "infoHash",
    "type": "text",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "min": 10,
      "max": 40,
      "pattern": "[0-9a-f]+|<redacted>"
    }
  }))

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "itvriumq",
    "name": "tracker",
    "type": "select",
    "required": true,
    "presentable": false,
    "unique": false,
    "options": {
      "maxSelect": 1,
      "values": [
        "Nyaa",
        "AnimeBytes",
        "AniDex",
        "RuTracker",
        "AnimeTosho",
        "BeyondHD",
        "Aither",
        "Blutopia",
        "HDBits",
        "BroadcastTheNet",
        "PassThePopcorn",
        "Other"
      ]
    }
  }))

  // remove
  collection.schema.removeField("g3qgxr39")

  // remove
  collection.schema.removeField("fpqqxvny")

  // remove
  collection.schema.removeField("fqsiswrc")

  return dao.saveCollection(collection)
})
