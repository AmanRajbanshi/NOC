const ping = require('ping');

const hosts = ['8.8.8.8', '1.1.1.1'];

hosts.forEach(async host => {
  const res = await ping.promise.probe(host);

  console.log(`${host} : ${res.alive}`);

  if (!res.alive) {
    console.log(`ALERT: ${host} DOWN`);
  }
});
