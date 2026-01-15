var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DesaIndonesia_1 = new ol.format.GeoJSON();
var features_DesaIndonesia_1 = format_DesaIndonesia_1.readFeatures(json_DesaIndonesia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_1.addFeatures(features_DesaIndonesia_1);
var lyr_DesaIndonesia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_1, 
                style: style_DesaIndonesia_1,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_1.png" /> Desa Indonesia'
            });
var format_JalanKotaBandarLampung_2 = new ol.format.GeoJSON();
var features_JalanKotaBandarLampung_2 = format_JalanKotaBandarLampung_2.readFeatures(json_JalanKotaBandarLampung_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanKotaBandarLampung_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanKotaBandarLampung_2.addFeatures(features_JalanKotaBandarLampung_2);
var lyr_JalanKotaBandarLampung_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanKotaBandarLampung_2, 
                style: style_JalanKotaBandarLampung_2,
                popuplayertitle: 'Jalan Kota Bandar Lampung',
                interactive: true,
                title: '<img src="styles/legend/JalanKotaBandarLampung_2.png" /> Jalan Kota Bandar Lampung'
            });
var format_BangunKotaBandarLampung_3 = new ol.format.GeoJSON();
var features_BangunKotaBandarLampung_3 = format_BangunKotaBandarLampung_3.readFeatures(json_BangunKotaBandarLampung_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BangunKotaBandarLampung_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BangunKotaBandarLampung_3.addFeatures(features_BangunKotaBandarLampung_3);
var lyr_BangunKotaBandarLampung_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BangunKotaBandarLampung_3, 
                style: style_BangunKotaBandarLampung_3,
                popuplayertitle: 'Bangun Kota Bandar Lampung',
                interactive: true,
                title: '<img src="styles/legend/BangunKotaBandarLampung_3.png" /> Bangun Kota Bandar Lampung'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_DesaIndonesia_1.setVisible(true);lyr_JalanKotaBandarLampung_2.setVisible(true);lyr_BangunKotaBandarLampung_3.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_DesaIndonesia_1,lyr_JalanKotaBandarLampung_2,lyr_BangunKotaBandarLampung_3];
lyr_DesaIndonesia_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_JalanKotaBandarLampung_2.set('fieldAliases', {'id': 'id', 'NmJln': 'NmJln', });
lyr_BangunKotaBandarLampung_3.set('fieldAliases', {'id': 'id', 'NmBngnan': 'NmBngnan', 'Keterangan': 'Keterangan', 'foto': 'foto', });
lyr_DesaIndonesia_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_JalanKotaBandarLampung_2.set('fieldImages', {'id': 'TextEdit', 'NmJln': 'TextEdit', });
lyr_BangunKotaBandarLampung_3.set('fieldImages', {'id': 'TextEdit', 'NmBngnan': 'TextEdit', 'Keterangan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_DesaIndonesia_1.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_JalanKotaBandarLampung_2.set('fieldLabels', {'id': 'no label', 'NmJln': 'no label', });
lyr_BangunKotaBandarLampung_3.set('fieldLabels', {'id': 'no label', 'NmBngnan': 'no label', 'Keterangan': 'no label', 'foto': 'no label', });
lyr_BangunKotaBandarLampung_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});