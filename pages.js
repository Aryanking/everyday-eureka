// Shared by the designed pages. Two facts about the sample project are kept for the browser session,
// so every page and the app describe the same project:
//   "ee-file"  = the third file was added on the Add files page
//   "ee-goalb" = the second learning goal was accepted on the Suggested learning goal page
(function () {
  var get = function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  var sum = null; try { sum = JSON.parse(get("ee-summary") || "null"); } catch (e) {}
  var EE = window.EEPage = {
    sum: sum,
    set: function (k) { try { sessionStorage.setItem(k, "1"); } catch (e) {} },
    file: function () { return get("ee-file") === "1"; },
    two: function () { return get("ee-goalb") === "1" || !!(sum && sum.two) || (location.hash === "#after" && /project\.html$/.test(location.pathname)); }
  };
  EE.sync = function () {
    var two = EE.two(), file = EE.file();
    document.querySelectorAll('a[href="project.html"],a[href="project.html#after"]').forEach(function (a) { a.setAttribute("href", two ? "project.html#after" : "project.html"); });
    var b = document.getElementById("nav-goalb"); if (b) b.hidden = !two;
    var on = { file: file, nofile: !file, two: two, nottwo: !two };
    document.querySelectorAll("[data-if]").forEach(function (el) { el.hidden = !on[el.getAttribute("data-if")]; });
  };
  // a control marked data-set records its fact before the link under it is followed
  document.addEventListener("click", function (ev) { var t = ev.target.closest && ev.target.closest("[data-set]"); if (t) EE.set(t.getAttribute("data-set")); }, true);
  EE.sync(); window.addEventListener("hashchange", EE.sync);
  // A page brought back by Back or Forward from the browser's memory is loaded again, so it shows what the session holds now
  window.addEventListener("pageshow", function (ev) { if (ev.persisted) location.reload(); });
})();
