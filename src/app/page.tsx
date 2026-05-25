"use client";
import { jsPDF } from "jspdf";
import {imageFont} from '../image';
import autoTable from "jspdf-autotable";

const horizintalMargin = 10;
const heightMaxInFirstPage = 69;
const heightMaxInNextPage = 175;
const marginTop = 50;

export default function HomePage() {
  const handleGenerarPDF = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "letter"
    });

    let pageWidth = doc.internal.pageSize.getWidth();
    let pageHeight = doc.internal.pageSize.getHeight();
    const tableStartY = 142;

    autoTable(doc, {
      startY: tableStartY,   
      showHead: "firstPage",     
      margin: { top: 45, left: horizintalMargin+10, right: horizintalMargin+10, bottom: 30},
      head: [["PROPIEDAD", "CANTIDAD", "TIPO ATIVO FIJO","CLASIFICACION","MARCA","MODELO","CARACTERISTICAS","ESTADO","OBSERVACIONES"]],
      body: [
        ["MAYOREO DE COPIADORAS SA DE CV", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "USO EXCLUSIVO PARA MULTIFUNCION AL RICOH MP 5054, INSTALADO 15/01/2021_06:25P.M."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "LOCKER DE ACERO C/PATAS LFP44.4 PUERTAS C/CHAPA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
        ["ITECCE", "1", "COMPUTADORA","COMPUTO", "LENOVO", "EFF-43",'BLANCA\nGRANDE', "REGULAR", "FALLA AL MOMENTO DE CARGAR."],
       
      ],
      willDrawPage: (data: any) => {
        doc.addImage(imageFont, "JPEG", 0, 0, pageWidth, pageHeight);
      },
      
      columnStyles: {
        0: { cellWidth: 18 },
        1: { cellWidth: 17 },
        2: { cellWidth: 24 },
        3: { cellWidth: 23 },
        4: { cellWidth: 14 },
        5: { cellWidth: 15 },
        6: { cellWidth: 28 },
        7: { cellWidth: 16 },
        8: { cellWidth: 28 },
      },
      headStyles: {
        fillColor: [0, 0, 0],
        textColor: 255,
        fontStyle: "bold",
        fontSize: 7
      },
      bodyStyles: {
        fillColor: false,
        fontSize:7,
        textColor: [0, 0, 0],
      },
      //Para el color del borde y centrar de manera vertical
      styles: {
        lineWidth: 0.1,
        lineColor: [102, 102, 102],
        valign: "middle",
      },
      
      //Para quitar el color de las lineas
      alternateRowStyles: {
        fillColor: false,
      },

    } as any);

    const table = (doc as any).lastAutoTable;
   
    let tableHeight = table.body.reduce((acc:number, currentValue:any) => {
      return acc + currentValue.height;
    },0);

    
    tableHeight = Math.round(tableHeight);
    pageHeight = Math.round(pageHeight);
    console.log(tableHeight);
    //Tamaño y posicion de la linea de firma
    const widthLine = 100;
    const x1 = (pageWidth - widthLine) / 2;
    const x2 = x1 + widthLine;
    let tableMarginBottom = 21;

    const lineMarginTop = 20;
    //Para agregar la parte de quien firma en otra hoja en caso de que no quepa en la primera.
    if(tableHeight <= heightMaxInFirstPage) {
      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
    

      doc.text(
        "De acuerdo con lo anterior se hace constar que el equipo se entrega en las condiciones antes mencionadas.",
        horizintalMargin+10, tableStartY+tableHeight+tableMarginBottom
      );
      //tableStartY en página dos = 50
      //tableHeight en página dos = 97 - el alto total de la tabla 
      doc.line(x1, tableStartY+tableHeight+tableMarginBottom+lineMarginTop, x2, tableStartY+tableHeight+tableMarginBottom+lineMarginTop);

      doc.text(
        "FIRMA DE RESPONSABLE DEL EQUIPO",
        pageWidth / 2, tableStartY+tableHeight+tableMarginBottom+lineMarginTop+7,
        {align:'center'}
      );
      doc.setFont("helvetica", "bold");
      doc.text(
        "LIC. MIRIAM LETICIO RODRIGUEZ SANTANA",
        pageWidth / 2,tableStartY+tableHeight+tableMarginBottom+lineMarginTop+12,
        {align:'center'}
      );
    } else {
      // la tabla en la página uno mide 97mm
      // la tabla en la página dos mide 203mm
      // espacio requerido para la la firma 
      //>100 la tabla ocupa 2 hojas
      const heightNextPage = tableHeight - 97;
      const heightLastPage = heightNextPage % 203;
     
      console.log({pageHeight});
      console.log({heightLastPage});

      if(heightLastPage > 0 && heightLastPage <= heightMaxInNextPage) {
        tableMarginBottom = tableMarginBottom - 10;
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
    

        doc.text(
          "De acuerdo con lo anterior se hace constar que el equipo se entrega en las condiciones antes mencionadas.",
          horizintalMargin+10, marginTop+heightLastPage+tableMarginBottom
        );
        //tableStartY en página dos = 50
        //tableHeight en página dos = 97 - el alto total de la tabla 
        doc.line(x1, marginTop+heightLastPage+tableMarginBottom+lineMarginTop, x2, marginTop+heightLastPage+tableMarginBottom+lineMarginTop);

        doc.text(
          "FIRMA DE RESPONSABLE DEL EQUIPO",
          pageWidth / 2, marginTop+heightLastPage+tableMarginBottom+lineMarginTop+7,
          {align:'center'}
        );
        doc.setFont("helvetica", "bold");
        doc.text(
          "LIC. MIRIAM LETICIO RODRIGUEZ SANTANA",
          pageWidth / 2,marginTop+heightLastPage+tableMarginBottom+lineMarginTop+12,
          {align:'center'}
        );

      } else {
        doc.addPage();
        doc.addImage(imageFont, "JPEG", 0 ,0, pageWidth, pageHeight);
       
        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
    
        doc.text(
          "De acuerdo con lo anterior se hace constar que el equipo se entrega en las condiciones antes mencionadas.",
          horizintalMargin+10,marginTop
        );
    
        doc.line(x1, marginTop+lineMarginTop, x2, marginTop+lineMarginTop);
    
        doc.text(
          "FIRMA DE RESPONSABLE DEL EQUIPO",
          pageWidth / 2, marginTop+lineMarginTop+7,
          {align:'center'}
        );
        doc.setFont("helvetica", "bold");
        doc.text(
          "LIC. MIRIAM LETICIO RODRIGUEZ SANTANA",
          pageWidth / 2,marginTop+lineMarginTop+12,
          {align:'center'}
        );
      }
    }

    doc.setPage(1);

    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("HOJA DE RESGUARDO DE ACTIVO FIJO", pageWidth / 2, 50, {align:'center'});

    doc.setFontSize(9),
    doc.text(
      "Manzanillo, Colima a 13 de diciembre de 2026", 
      doc.internal.pageSize.getWidth()-horizintalMargin,63,
      {
        align:'right'
      }
    );

    doc.text(
      "DEPARTAMENTO: FACTURACIÓN Y COBRANZA", 
      horizintalMargin,70
    );
    doc.text(
      "NOMBRE: LIC. MIRIAM LETICIA RODRIGUEZ SANTANA", 
      horizintalMargin,80
    );
    doc.setFont("helvetica", "normal");
    doc.text(
      "Por medio de la presenta hago constar que recibí el siguiente material del inventario por parte de la universidad y me comprometo \na cumplir con todas las políticas que a continuación se describen", 
      horizintalMargin,90,
      {
        lineHeightFactor: 2//Para multiplicar el expacio entre lineas, 1 = 5, opcion por dejecto 2 = 10, 3 = 15...
      }
    );
    doc.text(
      "•    Darle el uso adecuado para el cual se me fue entregada, siendo únicamente actividades de la universidad.", 
      horizintalMargin+10,105
    );
    doc.text(
      "•    No llevar fuera de las instalaciones, ni prestarlo.", 
      horizintalMargin+10,111
    );
    doc.text(
      "•    Informar a mi jefe inmediato y al departamento administrativo en caso de daño o pérdida de material de oficina o \n     activo fijo y en caso de equipo informatico avisar a dpto. de sistemas.", 
      horizintalMargin+10,117,
      {
        lineHeightFactor: 2
      }
    );
    doc.text(
      "•    En caso de daño por mal uso o extravío, me comprometo a cubrir con los costos por la reparación o sustitución.", 
      horizintalMargin+10,130
    );
     doc.text(
      "•    Entregar a la empresa cuando me lo requieran o en el momento en el que exista la separación de la relación laboral.", 
      horizintalMargin+10,136
    );

    doc.save("documento.pdf");
  };

  return (
    <div>
      <button onClick={handleGenerarPDF}>Generar PDF</button>
    </div>
  );
}