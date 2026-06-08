var wms_layers = [];

var format_Am_del_Sur_0 = new ol.format.GeoJSON();
var features_Am_del_Sur_0 = format_Am_del_Sur_0.readFeatures(json_Am_del_Sur_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Am_del_Sur_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Am_del_Sur_0.addFeatures(features_Am_del_Sur_0);
var lyr_Am_del_Sur_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Am_del_Sur_0, 
                style: style_Am_del_Sur_0,
                popuplayertitle: 'Am_del_Sur',
                interactive: true,
                title: '<img src="styles/legend/Am_del_Sur_0.png" /> Am_del_Sur'
            });
var format_Argentina_1 = new ol.format.GeoJSON();
var features_Argentina_1 = format_Argentina_1.readFeatures(json_Argentina_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Argentina_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Argentina_1.addFeatures(features_Argentina_1);
var lyr_Argentina_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Argentina_1, 
                style: style_Argentina_1,
                popuplayertitle: 'Argentina',
                interactive: true,
                title: '<img src="styles/legend/Argentina_1.png" /> Argentina'
            });
var format_salta_2 = new ol.format.GeoJSON();
var features_salta_2 = format_salta_2.readFeatures(json_salta_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_salta_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_salta_2.addFeatures(features_salta_2);
var lyr_salta_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_salta_2, 
                style: style_salta_2,
                popuplayertitle: 'salta',
                interactive: true,
                title: '<img src="styles/legend/salta_2.png" /> salta'
            });
var format_Anta_3 = new ol.format.GeoJSON();
var features_Anta_3 = format_Anta_3.readFeatures(json_Anta_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Anta_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Anta_3.addFeatures(features_Anta_3);
var lyr_Anta_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Anta_3, 
                style: style_Anta_3,
                popuplayertitle: 'Anta',
                interactive: true,
                title: '<img src="styles/legend/Anta_3.png" /> Anta'
            });
var format_cursos_de_agua_4 = new ol.format.GeoJSON();
var features_cursos_de_agua_4 = format_cursos_de_agua_4.readFeatures(json_cursos_de_agua_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_cursos_de_agua_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cursos_de_agua_4.addFeatures(features_cursos_de_agua_4);
var lyr_cursos_de_agua_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cursos_de_agua_4, 
                style: style_cursos_de_agua_4,
                popuplayertitle: 'cursos_de_agua',
                interactive: true,
                title: '<img src="styles/legend/cursos_de_agua_4.png" /> cursos_de_agua'
            });
var format_red_vial_5 = new ol.format.GeoJSON();
var features_red_vial_5 = format_red_vial_5.readFeatures(json_red_vial_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_red_vial_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_red_vial_5.addFeatures(features_red_vial_5);
var lyr_red_vial_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_red_vial_5, 
                style: style_red_vial_5,
                popuplayertitle: 'red_vial',
                interactive: true,
                title: '<img src="styles/legend/red_vial_5.png" /> red_vial'
            });
var format_plantaciones_forestales_6 = new ol.format.GeoJSON();
var features_plantaciones_forestales_6 = format_plantaciones_forestales_6.readFeatures(json_plantaciones_forestales_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_plantaciones_forestales_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_plantaciones_forestales_6.addFeatures(features_plantaciones_forestales_6);
var lyr_plantaciones_forestales_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_plantaciones_forestales_6, 
                style: style_plantaciones_forestales_6,
                popuplayertitle: 'plantaciones_forestales',
                interactive: true,
    title: 'plantaciones_forestales<br />\
    <img src="styles/legend/plantaciones_forestales_6_0.png" /> Cedrela<br />\
    <img src="styles/legend/plantaciones_forestales_6_1.png" /> Cupressus<br />\
    <img src="styles/legend/plantaciones_forestales_6_2.png" /> Eucaliptus<br />\
    <img src="styles/legend/plantaciones_forestales_6_3.png" /> No identificado<br />\
    <img src="styles/legend/plantaciones_forestales_6_4.png" /> Pinus<br />\
    <img src="styles/legend/plantaciones_forestales_6_5.png" /> Prosopis<br />\
    <img src="styles/legend/plantaciones_forestales_6_6.png" /> Tectona<br />\
    <img src="styles/legend/plantaciones_forestales_6_7.png" /> <br />' });
var format_localidades_7 = new ol.format.GeoJSON();
var features_localidades_7 = format_localidades_7.readFeatures(json_localidades_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_localidades_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_localidades_7.addFeatures(features_localidades_7);
var lyr_localidades_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_localidades_7, 
                style: style_localidades_7,
                popuplayertitle: 'localidades',
                interactive: true,
                title: '<img src="styles/legend/localidades_7.png" /> localidades'
            });
var format_Zona_Potencial_Desarrollo_Forestal_8 = new ol.format.GeoJSON();
var features_Zona_Potencial_Desarrollo_Forestal_8 = format_Zona_Potencial_Desarrollo_Forestal_8.readFeatures(json_Zona_Potencial_Desarrollo_Forestal_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zona_Potencial_Desarrollo_Forestal_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zona_Potencial_Desarrollo_Forestal_8.addFeatures(features_Zona_Potencial_Desarrollo_Forestal_8);
var lyr_Zona_Potencial_Desarrollo_Forestal_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zona_Potencial_Desarrollo_Forestal_8, 
                style: style_Zona_Potencial_Desarrollo_Forestal_8,
                popuplayertitle: 'Zona_Potencial_Desarrollo_Forestal',
                interactive: true,
                title: '<img src="styles/legend/Zona_Potencial_Desarrollo_Forestal_8.png" /> Zona_Potencial_Desarrollo_Forestal'
            });

lyr_Am_del_Sur_0.setVisible(true);lyr_Argentina_1.setVisible(true);lyr_salta_2.setVisible(true);lyr_Anta_3.setVisible(true);lyr_cursos_de_agua_4.setVisible(true);lyr_red_vial_5.setVisible(true);lyr_plantaciones_forestales_6.setVisible(true);lyr_localidades_7.setVisible(true);lyr_Zona_Potencial_Desarrollo_Forestal_8.setVisible(true);
var layersList = [lyr_Am_del_Sur_0,lyr_Argentina_1,lyr_salta_2,lyr_Anta_3,lyr_cursos_de_agua_4,lyr_red_vial_5,lyr_plantaciones_forestales_6,lyr_localidades_7,lyr_Zona_Potencial_Desarrollo_Forestal_8];
lyr_Am_del_Sur_0.set('fieldAliases', {'objectid': 'objectid', 'nprov': 'nprov', 'shape_Leng': 'shape_Leng', 'shape_Area': 'shape_Area', 'nom_abrev': 'nom_abrev', 'tipo': 'tipo', });
lyr_Argentina_1.set('fieldAliases', {'FNA': 'FNA', 'GNA': 'GNA', 'NAM': 'NAM', 'SAG': 'SAG', 'IN1': 'IN1', });
lyr_salta_2.set('fieldAliases', {'objeto': 'objeto', 'nam': 'nam', });
lyr_Anta_3.set('fieldAliases', {'gna': 'gna', 'nam': 'nam', 'sag': 'sag', });
lyr_cursos_de_agua_4.set('fieldAliases', {'GEODB_OID': 'GEODB_OID', 'NOMBRE': 'NOMBRE', 'RégIMEN_R': 'RégIMEN_R', 'FUENTE': 'FUENTE', 'OPERADOR': 'OPERADOR', 'RESPONSABL': 'RESPONSABL', 'CARGO': 'CARGO', 'COORD': 'COORD', 'SP': 'SP', 'DATUM': 'DATUM', 'AC': 'AC', });
lyr_red_vial_5.set('fieldAliases', {'NOMBRE': 'NOMBRE', 'TIPO': 'TIPO', 'MATERIAL': 'MATERIAL', });
lyr_plantaciones_forestales_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'COD_GENERO': 'COD_GENERO', 'GENERO': 'GENERO', 'FECHA': 'FECHA', 'PROVINCIA': 'PROVINCIA', 'Ecoreg': 'Ecoreg', 'Fuente': 'Fuente', 'ID': 'ID', });
lyr_localidades_7.set('fieldAliases', {'gid': 'gid', 'objeto': 'objeto', 'fna': 'fna', 'fdc': 'fdc', 'sag': 'sag', });
lyr_Zona_Potencial_Desarrollo_Forestal_8.set('fieldAliases', {'CLASS_ID': 'CLASS_ID', 'CLASS_ID_2': 'CLASS_ID_2', 'descri': 'descri', 'Aptitud': 'Aptitud', 'OBJECTID': 'OBJECTID', 'CAT_GRAL': 'CAT_GRAL', 'CAT_DET': 'CAT_DET', 'COLOR_GRAL': 'COLOR_GRAL', 'COLOR_DET': 'COLOR_DET', 'Color': 'Color', 'NOMBRE': 'NOMBRE', 'TIPO': 'TIPO', 'MATERIAL': 'MATERIAL', 'C_ID': 'C_ID', 'ID': 'ID', 'valor': 'valor', 'area_ha': 'area_ha', });
lyr_Am_del_Sur_0.set('fieldImages', {'objectid': 'Range', 'nprov': 'TextEdit', 'shape_Leng': 'TextEdit', 'shape_Area': 'TextEdit', 'nom_abrev': 'TextEdit', 'tipo': 'TextEdit', });
lyr_Argentina_1.set('fieldImages', {'FNA': 'TextEdit', 'GNA': 'TextEdit', 'NAM': 'TextEdit', 'SAG': 'TextEdit', 'IN1': 'TextEdit', });
lyr_salta_2.set('fieldImages', {'objeto': 'TextEdit', 'nam': 'TextEdit', });
lyr_Anta_3.set('fieldImages', {'gna': 'TextEdit', 'nam': 'TextEdit', 'sag': 'TextEdit', });
lyr_cursos_de_agua_4.set('fieldImages', {'GEODB_OID': 'TextEdit', 'NOMBRE': 'TextEdit', 'RégIMEN_R': 'TextEdit', 'FUENTE': 'TextEdit', 'OPERADOR': 'TextEdit', 'RESPONSABL': 'TextEdit', 'CARGO': 'TextEdit', 'COORD': 'TextEdit', 'SP': 'TextEdit', 'DATUM': 'TextEdit', 'AC': 'TextEdit', });
lyr_red_vial_5.set('fieldImages', {'NOMBRE': 'TextEdit', 'TIPO': 'TextEdit', 'MATERIAL': 'TextEdit', });
lyr_plantaciones_forestales_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'COD_GENERO': 'TextEdit', 'GENERO': 'TextEdit', 'FECHA': 'TextEdit', 'PROVINCIA': 'TextEdit', 'Ecoreg': 'TextEdit', 'Fuente': 'TextEdit', 'ID': 'Range', });
lyr_localidades_7.set('fieldImages', {'gid': 'TextEdit', 'objeto': 'TextEdit', 'fna': 'TextEdit', 'fdc': 'TextEdit', 'sag': 'TextEdit', });
lyr_Zona_Potencial_Desarrollo_Forestal_8.set('fieldImages', {'CLASS_ID': 'TextEdit', 'CLASS_ID_2': 'TextEdit', 'descri': 'TextEdit', 'Aptitud': 'TextEdit', 'OBJECTID': 'Range', 'CAT_GRAL': 'TextEdit', 'CAT_DET': 'TextEdit', 'COLOR_GRAL': 'TextEdit', 'COLOR_DET': 'TextEdit', 'Color': 'Range', 'NOMBRE': 'TextEdit', 'TIPO': 'TextEdit', 'MATERIAL': 'TextEdit', 'C_ID': 'Range', 'ID': 'Range', 'valor': 'TextEdit', 'area_ha': 'Range', });
lyr_Am_del_Sur_0.set('fieldLabels', {'objectid': 'no label', 'nprov': 'no label', 'shape_Leng': 'no label', 'shape_Area': 'no label', 'nom_abrev': 'no label', 'tipo': 'no label', });
lyr_Argentina_1.set('fieldLabels', {'FNA': 'no label', 'GNA': 'no label', 'NAM': 'no label', 'SAG': 'no label', 'IN1': 'no label', });
lyr_salta_2.set('fieldLabels', {'objeto': 'no label', 'nam': 'no label', });
lyr_Anta_3.set('fieldLabels', {'gna': 'no label', 'nam': 'no label', 'sag': 'no label', });
lyr_cursos_de_agua_4.set('fieldLabels', {'GEODB_OID': 'no label', 'NOMBRE': 'no label', 'RégIMEN_R': 'no label', 'FUENTE': 'no label', 'OPERADOR': 'no label', 'RESPONSABL': 'no label', 'CARGO': 'no label', 'COORD': 'no label', 'SP': 'no label', 'DATUM': 'no label', 'AC': 'no label', });
lyr_red_vial_5.set('fieldLabels', {'NOMBRE': 'no label', 'TIPO': 'no label', 'MATERIAL': 'no label', });
lyr_plantaciones_forestales_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'COD_GENERO': 'no label', 'GENERO': 'no label', 'FECHA': 'no label', 'PROVINCIA': 'no label', 'Ecoreg': 'no label', 'Fuente': 'no label', 'ID': 'no label', });
lyr_localidades_7.set('fieldLabels', {'gid': 'no label', 'objeto': 'no label', 'fna': 'no label', 'fdc': 'no label', 'sag': 'no label', });
lyr_Zona_Potencial_Desarrollo_Forestal_8.set('fieldLabels', {'CLASS_ID': 'no label', 'CLASS_ID_2': 'no label', 'descri': 'no label', 'Aptitud': 'no label', 'OBJECTID': 'no label', 'CAT_GRAL': 'no label', 'CAT_DET': 'no label', 'COLOR_GRAL': 'no label', 'COLOR_DET': 'no label', 'Color': 'no label', 'NOMBRE': 'no label', 'TIPO': 'no label', 'MATERIAL': 'no label', 'C_ID': 'no label', 'ID': 'no label', 'valor': 'no label', 'area_ha': 'no label', });
lyr_Zona_Potencial_Desarrollo_Forestal_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});