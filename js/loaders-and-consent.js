window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}

if (localStorage.getItem("consentMode") === null) {
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    functionality_storage: "denied",
    personalization_storage: "denied",
    security_storage: "granted",
    wait_for_update: 500,
  });
} else {
  gtag("consent", "default", JSON.parse(localStorage.getItem("consentMode")));
}

window.addEventListener("load", function () {
  function removeUtmParams() {
    function paramIsNotUtm(param) {
      const list = [
        "bs_utm_data",
        "bs_traffic_source",
        "bs_landing_page",
        "utm_source",
        "utm_medium",
        "utm_campaign",
      ];
      const val = param.split("=")[0];

      return !list.includes(val);

      // OR REMOVE ALL PARAMS BEGINNING WITH "utm_"
      // return param.slice(0, 4) !== 'utm_';
    }

    if (location && location.search && history && history.replaceState) {
      const params = location.search.slice(1).split("&");
      const newParams = params.filter(paramIsNotUtm);

      if (newParams.length < params.length) {
        const search = newParams.length ? "?" + newParams.join("&") : "";
        const url = location.pathname + search + location.hash;

        history.replaceState(null, null, url);
      }
    }
  }

  function intitAnalytics() {
    if (window && window.location.host.includes("brights.io")) {
      // Prod only
      window._intitAnalytics = true;

      (function (w, d, s, l, i) {
        w[l] = w[l] || [];
        w[l].push({
          "gtm.start": new Date().getTime(),
          event: "gtm.js",
        });
        var f = d.getElementsByTagName(s)[0],
          j = d.createElement(s),
          dl = l != "dataLayer" ? "&l=" + l : "";
        j.async = true;
        j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
        f.parentNode.insertBefore(j, f);
      })(window, document, "script", "dataLayer", "GTM-NPBJW4T");

      // (function (h, o, t, j, a, r) {
      //   h.hj =
      //     h.hj ||
      //     function () {
      //       (h.hj.q = h.hj.q || []).push(arguments);
      //     };
      //   h._hjSettings = { hjid: 1044056, hjsv: 6 };
      //   a = o.getElementsByTagName("head")[0];
      //   r = o.createElement("script");
      //   r.async = 1;
      //   r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv;
      //   a.appendChild(r);
      // })(
      //   window,
      //   document,
      //   "https://static.hotjar.com/c/hotjar-",
      //   ".js?sv="
      // );

      !(function () {
        var reb2b = (window.reb2b = window.reb2b || []);
        if (reb2b.invoked) return;
        reb2b.invoked = true;
        reb2b.methods = ["identify", "collect"];
        reb2b.factory = function (method) {
          return function () {
            var args = Array.prototype.slice.call(arguments);
            args.unshift(method);
            reb2b.push(args);
            return reb2b;
          };
        };
        for (var i = 0; i < reb2b.methods.length; i++) {
          var key = reb2b.methods[i];
          reb2b[key] = reb2b.factory(key);
        }
        reb2b.load = function (key) {
          var script = document.createElement("script");
          script.type = "text/javascript";
          script.async = true;
          script.src =
            "https://s3-us-west-2.amazonaws.com/b2bjsstore/b/" +
            key +
            "/reb2b.js.gz";
          var first = document.getElementsByTagName("script")[0];
          first.parentNode.insertBefore(script, first);
        };
        reb2b.SNIPPET_VERSION = "1.0.1";
        reb2b.load("5DNXY8H2EEO0");
      })();
    }

    setTimeout(removeUtmParams, 2000);
  }

  var events = ["mousemove", "focus", "scroll", "touchstart"];

  function initEventHadler() {
    events.forEach(function (event) {
      window.removeEventListener(event, initEventHadler);
    });
    clearTimeout(window._intitAnalyticsTimeOut);
    if (!window._intitAnalytics) {
      intitAnalytics();
    }
  }

  events.forEach(function (event) {
    const passive = event === "scroll" || event === "touchstart";
    window.addEventListener(event, initEventHadler, {passive});
  });
});

function initApollo() {
  var n = Math.random().toString(36).substring(7),
    o = document.createElement("script");
  (o.src =
    "https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=" +
    n),
    (o.async = !0),
    (o.defer = !0),
    (o.onload = function () {
      window.trackingFunctions.onLoad({appId: "663390397649910438b76ed6"});
    }),
    document.head.appendChild(o);
}
initApollo();

window.amplitudeAdd = function () {
  const isProduction = window.location.host.includes("brights.io");

  if (isProduction) {
    window.amplitude.add(window.sessionReplay.plugin({sampleRate: 1}));
    window.amplitude.init("5e71c7b3d5944416b76ca00f9e7c7ecd", {
      autocapture: {elementInteractions: true},
    });
  } else {
    window.amplitude.add(window.sessionReplay.plugin({sampleRate: 1}));
    window.amplitude.init("8525542e60b82644798dff5d39bda645", {
      fetchRemoteConfig: true,
      autocapture: true,
    });
  }
};
