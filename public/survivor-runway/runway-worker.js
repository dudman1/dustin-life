/*
  Survivor Runway Web Worker. Runs the hypothetical simulation off the main thread so the
  sliders stay smooth. No network: the only import is the model file next to this one.
*/
/* global importScripts, SurvivorRunway */
importScripts('runway-model.js');

self.onmessage = function (e) {
  var msg = e.data || {};
  try {
    var result = SurvivorRunway.simulate(msg.input);
    self.postMessage({ id: msg.id, ok: true, result: result });
  } catch (err) {
    self.postMessage({ id: msg.id, ok: false, error: String(err) });
  }
};
