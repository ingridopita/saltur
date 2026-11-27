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
var format_PontosPostosSaltur_2 = new ol.format.GeoJSON();
var features_PontosPostosSaltur_2 = format_PontosPostosSaltur_2.readFeatures(json_PontosPostosSaltur_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PontosPostosSaltur_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PontosPostosSaltur_2.addFeatures(features_PontosPostosSaltur_2);
var lyr_PontosPostosSaltur_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PontosPostosSaltur_2, 
                style: style_PontosPostosSaltur_2,
                popuplayertitle: 'Pontos Postos Saltur',
                interactive: true,
                title: '<img src="styles/legend/PontosPostosSaltur_2.png" /> Pontos Postos Saltur'
            });
var group_BaseMapas = new ol.layer.Group({
                                layers: [lyr_GoogleSatellite_0,],
                                fold: 'open',
                                title: 'Base Mapas'});

lyr_GoogleSatellite_0.setVisible(true);lyr_PostosSaltur_1.setVisible(true);lyr_PontosPostosSaltur_2.setVisible(true);
var layersList = [group_BaseMapas,lyr_PostosSaltur_1,lyr_PontosPostosSaltur_2];
lyr_PostosSaltur_1.set('fieldAliases', {'DES_OBJ': 'DES_OBJ', 'CAT_OBJ': 'CAT_OBJ', 'NM_CIR': 'NM_CIR', 'LOC_OBJ': 'LOC_OBJ', 'BAI_OBJ': 'BAI_OBJ', 'UND_OBJ': 'UND_OBJ', 'LONG_': 'LONG_', 'LAT': 'LAT', 'UTM_E': 'UTM_E', 'UTM_N': 'UTM_N', 'ORG_OBJ': 'ORG_OBJ', 'Área': 'Área', 'Unidade': 'Unidade', });
lyr_PontosPostosSaltur_2.set('fieldAliases', {'Nome': 'Nome', });
lyr_PostosSaltur_1.set('fieldImages', {'DES_OBJ': 'TextEdit', 'CAT_OBJ': 'TextEdit', 'NM_CIR': 'TextEdit', 'LOC_OBJ': 'TextEdit', 'BAI_OBJ': 'TextEdit', 'UND_OBJ': 'TextEdit', 'LONG_': 'TextEdit', 'LAT': 'TextEdit', 'UTM_E': 'TextEdit', 'UTM_N': 'TextEdit', 'ORG_OBJ': 'TextEdit', 'Área': 'TextEdit', 'Unidade': 'TextEdit', });
lyr_PontosPostosSaltur_2.set('fieldImages', {'Nome': 'TextEdit', });
lyr_PostosSaltur_1.set('fieldLabels', {'DES_OBJ': 'inline label - always visible', 'CAT_OBJ': 'inline label - always visible', 'NM_CIR': 'no label', 'LOC_OBJ': 'no label', 'BAI_OBJ': 'no label', 'UND_OBJ': 'hidden field', 'LONG_': 'inline label - visible with data', 'LAT': 'inline label - visible with data', 'UTM_E': 'hidden field', 'UTM_N': 'hidden field', 'ORG_OBJ': 'no label', 'Área': 'no label', 'Unidade': 'no label', });
lyr_PontosPostosSaltur_2.set('fieldLabels', {'Nome': 'inline label - always visible', });
lyr_PontosPostosSaltur_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});