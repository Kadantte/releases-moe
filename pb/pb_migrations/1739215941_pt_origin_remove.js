/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  db.newQuery(`
    UPDATE torrents
    SET url = substr(url, instr(substr(url, 9), '/') + 8)
    WHERE infoHash = '<redacted>'
  `)
    .execute()
}, (db) => {
  // add down queries...
})
