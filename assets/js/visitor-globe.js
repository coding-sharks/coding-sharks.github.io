/* Visitor globe for coding-sharks.github.io
 * Draws a rotating globe (d3 + world-atlas) and colours countries by visits.
 * Counts come from a Cloudflare Worker: POST /hit records this visit, GET /stats is the fallback.
 */
(function () {
  var API = "https://site-visitors.coding-sharks.workers.dev";
  var ATLAS = "assets/vendor/countries-110m.json";
  // ISO alpha-2 -> [lon, lat, name] (centroid of the largest polygon, from world-atlas 50m)
  var C = {"ZW":[29.9,-19,"Zimbabwe"],"ZM":[27.8,-13.5,"Zambia"],"YE":[47.5,15.9,"Yemen"],"VN":[106.3,16.5,"Vietnam"],"VE":[-66.2,7.1,"Venezuela"],"VA":[12.4,41.9,"Vatican"],"VU":[166.8,-15.2,"Vanuatu"],"UZ":[63.3,41.8,"Uzbekistan"],"UY":[-56,-32.8,"Uruguay"],"FM":[158.2,6.9,"Micronesia"],"MH":[171.2,7.1,"Marshall Is."],"MP":[145.7,15.2,"N. Mariana Is."],"VI":[-64.8,17.7,"U.S. Virgin Is."],"GU":[144.8,13.4,"Guam"],"AS":[-170.7,-14.3,"American Samoa"],"PR":[-66.5,18.2,"Puerto Rico"],"US":[-98.8,39.9,"United States of America"],"GS":[-36.7,-54.4,"S. Geo. and the Is."],"IO":[72.4,-7.3,"Br. Indian Ocean Ter."],"SH":[-5.7,-16,"Saint Helena"],"PN":[-128.3,-24.4,"Pitcairn Is."],"AI":[-63.1,18.2,"Anguilla"],"FK":[-58.8,-51.7,"Falkland Is."],"KY":[-81.3,19.3,"Cayman Is."],"BM":[-64.8,32.3,"Bermuda"],"VG":[-64.6,18.4,"British Virgin Is."],"TC":[-71.7,21.8,"Turks and Caicos Is."],"MS":[-62.2,16.7,"Montserrat"],"JE":[-2.1,49.2,"Jersey"],"GG":[-2.6,49.5,"Guernsey"],"IM":[-4.5,54.2,"Isle of Man"],"GB":[-2.4,53.8,"United Kingdom"],"AE":[54.3,23.9,"United Arab Emirates"],"UA":[31.3,49.2,"Ukraine"],"UG":[32.4,1.3,"Uganda"],"TM":[59.4,39.1,"Turkmenistan"],"TR":[35.4,39.1,"Turkey"],"TN":[9.6,34.1,"Tunisia"],"TT":[-61.3,10.4,"Trinidad and Tobago"],"TO":[-175.2,-21.2,"Tonga"],"TG":[1,8.5,"Togo"],"TL":[125.9,-8.8,"Timor-Leste"],"TH":[101,15.1,"Thailand"],"TZ":[34.8,-6.3,"Tanzania"],"TJ":[71,38.5,"Tajikistan"],"TW":[121,23.7,"Taiwan"],"SY":[38.5,35,"Syria"],"CH":[8.2,46.8,"Switzerland"],"SE":[16.2,62.4,"Sweden"],"SZ":[31.5,-26.6,"eSwatini"],"SR":[-55.9,4.1,"Suriname"],"SS":[30.3,7.3,"S. Sudan"],"SD":[29.9,16,"Sudan"],"LK":[80.7,7.6,"Sri Lanka"],"ES":[-3.6,40.4,"Spain"],"KR":[127.9,36.5,"South Korea"],"ZA":[25.2,-29,"South Africa"],"SO":[45.7,4.7,"Somalia"],"SB":[160.2,-9.6,"Solomon Is."],"SK":[19.5,48.7,"Slovakia"],"SI":[14.8,46.1,"Slovenia"],"SG":[103.8,1.4,"Singapore"],"SL":[-11.8,8.6,"Sierra Leone"],"SC":[55.5,-4.7,"Seychelles"],"RS":[20.8,44.2,"Serbia"],"SN":[-14.5,14.4,"Senegal"],"SA":[44.7,24.1,"Saudi Arabia"],"ST":[6.6,0.2,"São Tomé and Principe"],"SM":[12.5,43.9,"San Marino"],"WS":[-172.4,-13.6,"Samoa"],"VC":[-61.2,13.3,"St. Vin. and Gren."],"LC":[-61,13.9,"Saint Lucia"],"KN":[-62.7,17.3,"St. Kitts and Nevis"],"RW":[29.9,-2,"Rwanda"],"RU":[95.5,65.9,"Russia"],"RO":[25,45.8,"Romania"],"QA":[51.2,25.3,"Qatar"],"PT":[-8,39.7,"Portugal"],"PL":[19.4,52.1,"Poland"],"PH":[121.4,15.9,"Philippines"],"PE":[-74.4,-9.1,"Peru"],"PY":[-58.4,-23.2,"Paraguay"],"PG":[144.2,-6.6,"Papua New Guinea"],"PA":[-80.1,8.5,"Panama"],"PW":[134.6,7.5,"Palau"],"PK":[69.2,29.9,"Pakistan"],"OM":[56.1,20.6,"Oman"],"NO":[12.2,63.8,"Norway"],"KP":[127.2,40.1,"North Korea"],"NG":[8.1,9.6,"Nigeria"],"NE":[9.3,17.4,"Niger"],"NI":[-85,12.8,"Nicaragua"],"NZ":[170.6,-43.9,"New Zealand"],"NU":[-169.9,-19,"Niue"],"CK":[-159.8,-21.2,"Cook Is."],"NL":[5.6,52.3,"Netherlands"],"AW":[-70,12.5,"Aruba"],"CW":[-69,12.2,"Curaçao"],"NP":[83.9,28.3,"Nepal"],"NR":[166.9,-0.5,"Nauru"],"NA":[17.2,-22.1,"Namibia"],"MZ":[35.6,-17.2,"Mozambique"],"MA":[-8.7,29.8,"Morocco"],"EH":[-12.3,24.2,"W. Sahara"],"ME":[19.2,42.8,"Montenegro"],"MN":[103.1,47,"Mongolia"],"MD":[28.5,47.2,"Moldova"],"MC":[7.4,43.8,"Monaco"],"MX":[-102.2,23.9,"Mexico"],"MU":[57.6,-20.3,"Mauritius"],"MR":[-10.4,20.2,"Mauritania"],"MT":[14.4,35.9,"Malta"],"ML":[-3.6,17.3,"Mali"],"MV":[73.5,4.2,"Maldives"],"MY":[114.7,3.6,"Malaysia"],"MW":[34.3,-13.2,"Malawi"],"MG":[46.7,-19.3,"Madagascar"],"MK":[21.7,41.6,"Macedonia"],"LU":[6.1,49.8,"Luxembourg"],"LT":[23.9,55.3,"Lithuania"],"LI":[9.5,47.1,"Liechtenstein"],"LY":[18.1,27,"Libya"],"LR":[-9.3,6.5,"Liberia"],"LS":[28.2,-29.6,"Lesotho"],"LB":[35.9,33.9,"Lebanon"],"LV":[24.9,56.9,"Latvia"],"LA":[103.8,18.5,"Laos"],"KG":[74.5,41.5,"Kyrgyzstan"],"KW":[47.6,29.3,"Kuwait"],"KI":[-157.4,1.9,"Kiribati"],"KE":[37.8,0.6,"Kenya"],"KZ":[67.2,48.4,"Kazakhstan"],"JO":[36.8,31.2,"Jordan"],"JP":[137.9,36.6,"Japan"],"JM":[-77.3,18.2,"Jamaica"],"IT":[12.3,43.5,"Italy"],"IL":[35,31.5,"Israel"],"PS":[35.2,31.9,"Palestine"],"IE":[-8.1,53.2,"Ireland"],"IQ":[43.8,33,"Iraq"],"IR":[54.4,32.5,"Iran"],"ID":[114,-0.2,"Indonesia"],"IN":[79.5,22.8,"India"],"IS":[-18.6,65,"Iceland"],"HU":[19.4,47.2,"Hungary"],"HN":[-86.6,14.8,"Honduras"],"HT":[-72.7,18.9,"Haiti"],"GY":[-59,4.8,"Guyana"],"GW":[-14.9,12.1,"Guinea-Bissau"],"GN":[-10.9,10.4,"Guinea"],"GT":[-90.4,15.7,"Guatemala"],"GD":[-61.7,12.1,"Grenada"],"GR":[22.6,39.5,"Greece"],"GH":[-1.2,7.9,"Ghana"],"DE":[10.4,51,"Germany"],"GE":[43.5,42.2,"Georgia"],"GM":[-15.4,13.5,"Gambia"],"GA":[11.8,-0.6,"Gabon"],"FR":[2.5,46.6,"France"],"PM":[-56.3,46.9,"St. Pierre and Miquelon"],"WF":[-178.1,-14.3,"Wallis and Futuna Is."],"MF":[-63.1,18.1,"St-Martin"],"BL":[-62.8,17.9,"St-Barthélemy"],"PF":[-149.4,-17.7,"Fr. Polynesia"],"NC":[165.5,-21.3,"New Caledonia"],"TF":[69.5,-49.3,"Fr. S. Antarctic Lands"],"AX":[19.9,60.2,"Åland"],"FI":[26.2,64.3,"Finland"],"FJ":[178,-17.8,"Fiji"],"ET":[39.6,8.6,"Ethiopia"],"EE":[25.8,58.7,"Estonia"],"ER":[38.8,15.4,"Eritrea"],"GQ":[10.5,1.6,"Eq. Guinea"],"SV":[-88.9,13.7,"El Salvador"],"EG":[29.9,26.5,"Egypt"],"EC":[-78.4,-1.4,"Ecuador"],"DO":[-70.5,18.9,"Dominican Rep."],"DM":[-61.4,15.4,"Dominica"],"DJ":[42.6,11.7,"Djibouti"],"GL":[-41.8,73.1,"Greenland"],"FO":[-6.9,62.2,"Faeroe Is."],"DK":[9.3,56.2,"Denmark"],"CZ":[15.3,49.7,"Czechia"],"CY":[33,34.9,"Cyprus"],"CU":[-78.9,21.6,"Cuba"],"HR":[16.4,45.2,"Croatia"],"CI":[-5.6,7.6,"Côte d'Ivoire"],"CR":[-84.2,10,"Costa Rica"],"CD":[23.6,-2.9,"Dem. Rep. Congo"],"CG":[15.2,-0.8,"Congo"],"KM":[43.3,-11.7,"Comoros"],"CO":[-73.1,3.9,"Colombia"],"CN":[103.3,36.8,"China"],"MO":[113.5,22.2,"Macao"],"HK":[114.1,22.4,"Hong Kong"],"CL":[-70.9,-34.4,"Chile"],"TD":[18.6,15.3,"Chad"],"CF":[20.5,6.6,"Central African Rep."],"CV":[-23.6,15.1,"Cabo Verde"],"CA":[-99,58.6,"Canada"],"CM":[12.7,5.7,"Cameroon"],"KH":[104.9,12.7,"Cambodia"],"MM":[96.5,21.1,"Myanmar"],"BI":[29.9,-3.4,"Burundi"],"BF":[-1.8,12.3,"Burkina Faso"],"BG":[25.2,42.8,"Bulgaria"],"BN":[114.6,4.5,"Brunei"],"BR":[-53.2,-10.7,"Brazil"],"BW":[23.8,-22.2,"Botswana"],"BA":[17.8,44.2,"Bosnia and Herz."],"BO":[-64.7,-16.7,"Bolivia"],"BT":[90.4,27.4,"Bhutan"],"BJ":[2.3,9.6,"Benin"],"BZ":[-88.7,17.2,"Belize"],"BE":[4.6,50.6,"Belgium"],"BY":[28,53.5,"Belarus"],"BB":[-59.6,13.2,"Barbados"],"BD":[90.2,23.9,"Bangladesh"],"BH":[50.5,26,"Bahrain"],"BS":[-78,24.7,"Bahamas"],"AZ":[47.7,40.3,"Azerbaijan"],"AT":[14.1,47.6,"Austria"],"AU":[123.6,-12.4,"Ashmore and Cartier Is."],"HM":[73.5,-53.1,"Heard I. and McDonald Is."],"NF":[167.9,-29.1,"Norfolk Island"],"AM":[44.9,40.3,"Armenia"],"AR":[-64.7,-34.5,"Argentina"],"AG":[-61.8,17.1,"Antigua and Barb."],"AO":[17.6,-12.3,"Angola"],"AD":[1.6,42.5,"Andorra"],"DZ":[2.6,28.1,"Algeria"],"AL":[20.1,41.1,"Albania"],"AF":[65.9,33.8,"Afghanistan"],"AQ":[83,-84.7,"Antarctica"],"SX":[-63.1,18.1,"Sint Maarten"]};
  // ISO alpha-2 -> ISO numeric (world-atlas feature ids)
  var N = {"AW":"533","AF":"004","AO":"024","AI":"660","AX":"248","AL":"008","AD":"020","AE":"784","AR":"032","AM":"051","AS":"016","AQ":"010","TF":"260","AG":"028","AU":"036","AT":"040","AZ":"031","BI":"108","BE":"056","BJ":"204","BQ":"535","BF":"854","BD":"050","BG":"100","BH":"048","BS":"044","BA":"070","BL":"652","BY":"112","BZ":"084","BM":"060","BO":"068","BR":"076","BB":"052","BN":"096","BT":"064","BV":"074","BW":"072","CF":"140","CA":"124","CC":"166","CH":"756","CL":"152","CN":"156","CI":"384","CM":"120","CD":"180","CG":"178","CK":"184","CO":"170","KM":"174","CV":"132","CR":"188","CU":"192","CW":"531","CX":"162","KY":"136","CY":"196","CZ":"203","DE":"276","DJ":"262","DM":"212","DK":"208","DO":"214","DZ":"012","EC":"218","EG":"818","ER":"232","EH":"732","ES":"724","EE":"233","ET":"231","FI":"246","FJ":"242","FK":"238","FR":"250","FO":"234","FM":"583","GA":"266","GB":"826","GE":"268","GG":"831","GH":"288","GI":"292","GN":"324","GP":"312","GM":"270","GW":"624","GQ":"226","GR":"300","GD":"308","GL":"304","GT":"320","GF":"254","GU":"316","GY":"328","HK":"344","HM":"334","HN":"340","HR":"191","HT":"332","HU":"348","ID":"360","IM":"833","IN":"356","IO":"086","IE":"372","IR":"364","IQ":"368","IS":"352","IL":"376","IT":"380","JM":"388","JE":"832","JO":"400","JP":"392","KZ":"398","KE":"404","KG":"417","KH":"116","KI":"296","KN":"659","KR":"410","KW":"414","LA":"418","LB":"422","LR":"430","LY":"434","LC":"662","LI":"438","LK":"144","LS":"426","LT":"440","LU":"442","LV":"428","MO":"446","MF":"663","MA":"504","MC":"492","MD":"498","MG":"450","MV":"462","MX":"484","MH":"584","MK":"807","ML":"466","MT":"470","MM":"104","ME":"499","MN":"496","MP":"580","MZ":"508","MR":"478","MS":"500","MQ":"474","MU":"480","MW":"454","MY":"458","YT":"175","NA":"516","NC":"540","NE":"562","NF":"574","NG":"566","NI":"558","NU":"570","NL":"528","NO":"578","NP":"524","NR":"520","NZ":"554","OM":"512","PK":"586","PA":"591","PN":"612","PE":"604","PH":"608","PW":"585","PG":"598","PL":"616","PR":"630","KP":"408","PT":"620","PY":"600","PS":"275","PF":"258","QA":"634","RE":"638","RO":"642","RU":"643","RW":"646","SA":"682","SD":"729","SN":"686","SG":"702","GS":"239","SH":"654","SJ":"744","SB":"090","SL":"694","SV":"222","SM":"674","SO":"706","PM":"666","RS":"688","SS":"728","ST":"678","SR":"740","SK":"703","SI":"705","SE":"752","SZ":"748","SX":"534","SC":"690","SY":"760","TC":"796","TD":"148","TG":"768","TH":"764","TJ":"762","TK":"772","TM":"795","TL":"626","TO":"776","TT":"780","TN":"788","TR":"792","TV":"798","TW":"158","TZ":"834","UG":"800","UA":"804","UM":"581","UY":"858","US":"840","UZ":"860","VA":"336","VC":"670","VE":"862","VG":"092","VI":"850","VN":"704","VU":"548","WF":"876","WS":"882","YE":"887","ZA":"710","ZM":"894","ZW":"716"};

  var root = document.getElementById("visitor-globe");
  if (!root || !window.d3 || !window.topojson) return;
  var d3 = window.d3;
  var svg = d3.select(root).select("svg");
  var tip = root.querySelector(".vglobe__tip");
  var cap = root.querySelector(".vglobe__caption");

  var size = Math.min(280, root.clientWidth || 280);
  var r = size / 2 - 6;
  svg.attr("viewBox", "0 0 " + size + " " + size).attr("width", size).attr("height", size);
  var proj = d3.geoOrthographic().scale(r).translate([size / 2, size / 2]).clipAngle(90).rotate([-103.8, -10]);
  var path = d3.geoPath(proj);

  var defs = svg.append("defs");
  var g1 = defs.append("radialGradient").attr("id", "vg-ocean").attr("cx", "38%").attr("cy", "32%");
  g1.append("stop").attr("offset", "0%").attr("stop-color", "#2b4f80");
  g1.append("stop").attr("offset", "100%").attr("stop-color", "#0c1a30");
  var glow = defs.append("filter").attr("id", "vg-glow").attr("x", "-50%").attr("y", "-50%").attr("width", "200%").attr("height", "200%");
  glow.append("feGaussianBlur").attr("stdDeviation", 2.2).attr("result", "b");
  var mg = glow.append("feMerge"); mg.append("feMergeNode").attr("in", "b"); mg.append("feMergeNode").attr("in", "SourceGraphic");

  svg.append("circle").attr("cx", size / 2).attr("cy", size / 2).attr("r", r + 3).attr("fill", "none")
     .attr("stroke", "rgba(208,134,47,.25)").attr("stroke-width", 6);
  svg.append("path").datum({ type: "Sphere" }).attr("class", "vg-sphere").attr("fill", "url(#vg-ocean)");
  svg.append("path").datum(d3.geoGraticule10()).attr("class", "vg-grat").attr("fill", "none")
     .attr("stroke", "rgba(255,255,255,.07)").attr("stroke-width", .6);
  var gLand = svg.append("g"), gDots = svg.append("g");

  var counts = {}, byNum = {}, features = [];
  Object.keys(N).forEach(function (a2) { byNum[N[a2]] = a2; });

  function fmt(n) { return (n || 0).toLocaleString("en-US"); }
  function nameOf(a2, f) { return (C[a2] && C[a2][2]) || (f && f.properties && f.properties.name) || a2; }

  function render() {
    gLand.selectAll("path").attr("d", path);
    svg.selectAll(".vg-sphere, .vg-grat").attr("d", path);
    var center = proj.invert([size / 2, size / 2]);
    gDots.selectAll("circle").each(function (d) {
      var vis = d3.geoDistance([d.lon, d.lat], center) < Math.PI / 2 - 0.05;
      var p = proj([d.lon, d.lat]);
      d3.select(this).attr("display", vis ? null : "none").attr("cx", p[0]).attr("cy", p[1]);
    });
  }

  function showTip(evt, a2, f) {
    var n = counts[a2] || 0;
    tip.textContent = nameOf(a2, f) + " · " + fmt(n) + (n === 1 ? " visit" : " visits");
    var b = root.getBoundingClientRect();
    tip.style.left = (evt.clientX - b.left + 12) + "px";
    tip.style.top = (evt.clientY - b.top - 10) + "px";
    tip.style.opacity = 1;
  }
  function hideTip() { tip.style.opacity = 0; }

  function paint() {
    var max = d3.max(Object.values(counts)) || 1;
    var t = d3.scaleLog().domain([1, Math.max(2, max)]).range([0.35, 1]).clamp(true);
    var color = function (a2) { var n = counts[a2]; return n ? d3.interpolateRgb("#7a5a36", "#f0a34a")(t(n)) : "#3a5a85"; };
    gLand.selectAll("path").attr("fill", function (f) { return color(byNum[f.id]); });
    var dots = Object.keys(counts).filter(function (a2) { return C[a2] && counts[a2] > 0; })
      .map(function (a2) { return { a2: a2, lon: C[a2][0], lat: C[a2][1], n: counts[a2] }; });
    var sel = gDots.selectAll("circle").data(dots, function (d) { return d.a2; });
    sel.enter().append("circle").attr("filter", "url(#vg-glow)").attr("fill", "#ffd28a").attr("stroke", "#fff").attr("stroke-width", .6)
      .on("mousemove", function (e, d) { showTip(e, d.a2); }).on("mouseleave", hideTip)
      .merge(sel).attr("r", function (d) { return 2.4 + 2.6 * Math.log10(1 + d.n); });
    sel.exit().remove();
    render();
  }

  function setStats(s) {
    if (!s) { cap.style.display = "none"; return; }  // API unreachable (e.g. workers.dev blocked): keep the globe, drop the numbers
    counts = s.countries || {}; delete counts.XX;
    var nc = Object.keys(counts).length;
    var pl = function (n, one, many) { return "<b>" + fmt(n) + "</b> " + (n === 1 ? one : many); };
    cap.innerHTML = pl(s.total, "visit", "visits") + " · " + pl(s.visitors, "visitor", "visitors") + " · " +
      pl(nc, "country/region", "countries/regions") + "<span>since " + (s.since || "") + "</span>";
    if (features.length) paint();
  }

  // slow auto-rotation; drag to spin; pauses while the pointer is on the globe
  var spinning = true, hover = false, last = null;
  d3.timer(function (el) {
    var dt = last === null ? 0 : el - last; last = el;
    if (spinning && !hover) { var rt = proj.rotate(); proj.rotate([rt[0] + dt * 0.008, rt[1]]); render(); }
  });
  svg.call(d3.drag()
    .on("start", function () { spinning = false; })
    .on("drag", function (e) {
      var rt = proj.rotate(), k = 75 / proj.scale();
      proj.rotate([rt[0] + e.dx * k, Math.max(-60, Math.min(60, rt[1] - e.dy * k))]); render();
    })
    .on("end", function () { spinning = true; }));
  svg.on("mouseenter", function () { hover = true; }).on("mouseleave", function () { hover = false; hideTip(); });

  fetch(ATLAS).then(function (r) { return r.json(); }).then(function (topo) {
    features = window.topojson.feature(topo, topo.objects.countries).features;
    gLand.selectAll("path").data(features).enter().append("path")
      .attr("stroke", "rgba(255,255,255,.22)").attr("stroke-width", .4).attr("fill", "#3a5a85")
      .on("mousemove", function (e, f) { var a2 = byNum[f.id]; if (a2) showTip(e, a2, f); })
      .on("mouseleave", hideTip);
    paint();
  });

  // give up quickly when the API host is silently dropped instead of hanging on "Loading…"
  function get(path, opt) {
    var ac = window.AbortController ? new AbortController() : null;
    if (ac) setTimeout(function () { ac.abort(); }, 8000);
    opt = opt || {}; if (ac) opt.signal = ac.signal;
    return fetch(API + path, opt).then(function (r) { if (!r.ok) throw 0; return r.json(); });
  }
  get("/hit", { method: "POST", mode: "cors" })
    .catch(function (e) { if (e && e.name === "AbortError") throw e; return get("/stats"); })
    .then(setStats)
    .catch(function () { setStats(null); });
})();
