var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_MysuruDistrictRoadNetwork_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Mysuru District Road Network<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/MysuruDistrictRoadNetwork_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8434739.071990, 1308297.619465, 8602779.624250, 1430891.553309]
        })
    });
var format_Villages_2 = new ol.format.GeoJSON();
var features_Villages_2 = format_Villages_2.readFeatures(json_Villages_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Villages_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Villages_2.addFeatures(features_Villages_2);
var lyr_Villages_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Villages_2, 
                style: style_Villages_2,
                popuplayertitle: 'Villages',
                interactive: false,
                title: '<img src="styles/legend/Villages_2.png" /> Villages'
            });
var format_Taluks_3 = new ol.format.GeoJSON();
var features_Taluks_3 = format_Taluks_3.readFeatures(json_Taluks_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Taluks_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Taluks_3.addFeatures(features_Taluks_3);
var lyr_Taluks_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Taluks_3, 
                style: style_Taluks_3,
                popuplayertitle: 'Taluks',
                interactive: false,
                title: '<img src="styles/legend/Taluks_3.png" /> Taluks'
            });
var format_MysoreDistrict_4 = new ol.format.GeoJSON();
var features_MysoreDistrict_4 = format_MysoreDistrict_4.readFeatures(json_MysoreDistrict_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MysoreDistrict_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MysoreDistrict_4.addFeatures(features_MysoreDistrict_4);
var lyr_MysoreDistrict_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MysoreDistrict_4, 
                style: style_MysoreDistrict_4,
                popuplayertitle: 'Mysore District',
                interactive: false,
                title: '<img src="styles/legend/MysoreDistrict_4.png" /> Mysore District'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_MysuruDistrictRoadNetwork_1.setVisible(true);lyr_Villages_2.setVisible(true);lyr_Taluks_3.setVisible(true);lyr_MysoreDistrict_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_MysuruDistrictRoadNetwork_1,lyr_Villages_2,lyr_Taluks_3,lyr_MysoreDistrict_4];
lyr_Villages_2.set('fieldAliases', {'KGISVillag': 'KGISVillag', 'KGISVill_1': 'KGISVill_1', 'KGISVill_2': 'KGISVill_2', 'KGISHobliI': 'KGISHobliI', 'UniqueVill': 'UniqueVill', 'BhoomiVill': 'BhoomiVill', 'LGDGPCode': 'LGDGPCode', 'LGD_Villag': 'LGD_Villag', 'SHAPESTAr': 'SHAPESTAr', 'SHAPESTLe': 'SHAPESTLe', });
lyr_Taluks_3.set('fieldAliases', {'fid': 'fid', 'KGISTalukC': 'KGISTalukC', 'LGD_TalukC': 'LGD_TalukC', 'KGISTalukN': 'KGISTalukN', 'KGISDistri': 'KGISDistri', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', });
lyr_MysoreDistrict_4.set('fieldAliases', {'fid': 'fid', 'KGISDistri': 'KGISDistri', 'LGD_Distri': 'LGD_Distri', 'KGISDist_1': 'KGISDist_1', 'BhuCodeDis': 'BhuCodeDis', 'SHAPE_STAr': 'SHAPE_STAr', 'SHAPE_STLe': 'SHAPE_STLe', });
lyr_Villages_2.set('fieldImages', {'KGISVillag': 'TextEdit', 'KGISVill_1': 'TextEdit', 'KGISVill_2': 'TextEdit', 'KGISHobliI': 'Range', 'UniqueVill': 'TextEdit', 'BhoomiVill': 'TextEdit', 'LGDGPCode': 'TextEdit', 'LGD_Villag': 'TextEdit', 'SHAPESTAr': 'TextEdit', 'SHAPESTLe': 'TextEdit', });
lyr_Taluks_3.set('fieldImages', {'fid': 'TextEdit', 'KGISTalukC': 'TextEdit', 'LGD_TalukC': 'TextEdit', 'KGISTalukN': 'TextEdit', 'KGISDistri': 'TextEdit', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', });
lyr_MysoreDistrict_4.set('fieldImages', {'fid': 'TextEdit', 'KGISDistri': 'TextEdit', 'LGD_Distri': 'TextEdit', 'KGISDist_1': 'TextEdit', 'BhuCodeDis': 'TextEdit', 'SHAPE_STAr': 'TextEdit', 'SHAPE_STLe': 'TextEdit', });
lyr_Villages_2.set('fieldLabels', {'KGISVillag': 'hidden field', 'KGISVill_1': 'hidden field', 'KGISVill_2': 'header label - visible with data', 'KGISHobliI': 'hidden field', 'UniqueVill': 'hidden field', 'BhoomiVill': 'hidden field', 'LGDGPCode': 'hidden field', 'LGD_Villag': 'hidden field', 'SHAPESTAr': 'hidden field', 'SHAPESTLe': 'hidden field', });
lyr_Taluks_3.set('fieldLabels', {'fid': 'no label', 'KGISTalukC': 'no label', 'LGD_TalukC': 'no label', 'KGISTalukN': 'header label - visible with data', 'KGISDistri': 'no label', 'SHAPE_STAr': 'no label', 'SHAPE_STLe': 'no label', });
lyr_MysoreDistrict_4.set('fieldLabels', {'fid': 'no label', 'KGISDistri': 'no label', 'LGD_Distri': 'no label', 'KGISDist_1': 'no label', 'BhuCodeDis': 'no label', 'SHAPE_STAr': 'no label', 'SHAPE_STLe': 'no label', });
lyr_MysoreDistrict_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});