var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 0.300000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_PostosSaltur_1 = new ol.format.GeoJSON();
var features_PostosSaltur_1 = format_PostosSaltur_1.readFeatures(json_PostosSaltur_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PostosSaltur_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PostosSaltur_1.addFeatures(features_PostosSaltur_1);
var lyr_PostosSaltur_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PostosSaltur_1, 
                style: style_PostosSaltur_1,
                popuplayertitle: 'Postos Saltur',
                interactive: true,
                title: '<img src="styles/legend/PostosSaltur_1.png" /> Postos Saltur'
            });
var group_BaseMapas = new ol.layer.Group({
                                layers: [lyr_GoogleSatellite_0,],
                                fold: 'open',
                                title: 'Base Mapas'});

lyr_GoogleSatellite_0.setVisible(true);lyr_PostosSaltur_1.setVisible(true);
var layersList = [group_BaseMapas,lyr_PostosSaltur_1];
lyr_PostosSaltur_1.set('fieldAliases', {'DES_OBJ': 'DES_OBJ', 'CAT_OBJ': 'CAT_OBJ', 'NM_CIR': 'NM_CIR', 'LOC_OBJ': 'LOC_OBJ', 'BAI_OBJ': 'BAI_OBJ', 'UND_OBJ': 'UND_OBJ', 'LONG_': 'LONG_', 'LAT': 'LAT', 'UTM_E': 'UTM_E', 'UTM_N': 'UTM_N', 'ORG_OBJ': 'ORG_OBJ', 'Área': 'Área', 'Unidade': 'Unidade', });
lyr_PostosSaltur_1.set('fieldImages', {'DES_OBJ': '', 'CAT_OBJ': '', 'NM_CIR': '', 'LOC_OBJ': '', 'BAI_OBJ': '', 'UND_OBJ': '', 'LONG_': '', 'LAT': '', 'UTM_E': '', 'UTM_N': '', 'ORG_OBJ': '', 'Área': '', 'Unidade': '', });
lyr_PostosSaltur_1.set('fieldLabels', {'DES_OBJ': 'no label', 'CAT_OBJ': 'no label', 'NM_CIR': 'no label', 'LOC_OBJ': 'no label', 'BAI_OBJ': 'no label', 'UND_OBJ': 'no label', 'LONG_': 'inline label - visible with data', 'LAT': 'inline label - visible with data', 'UTM_E': 'no label', 'UTM_N': 'no label', 'ORG_OBJ': 'no label', 'Área': 'no label', 'Unidade': 'no label', });
lyr_PostosSaltur_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});