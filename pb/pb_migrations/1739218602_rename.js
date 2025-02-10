/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  db.newQuery(`
    UPDATE torrents
    SET tracker = 'AB'
    WHERE tracker = 'AnimeBytes'
  `)
    .execute()
}, (db) => {
  db.newQuery(`
    UPDATE torrents
    SET tracker = 'AnimeBytes'
    WHERE tracker = 'AB'
  `)
    .execute()
})
