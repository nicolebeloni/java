function ex03 () {
    let ganhoanual =0;
    let gastoanual =0;
    let saldoanual =0;

    for (let i = 1; i<=12; i++){

        let ganho= Number(prompt ("ganho do mes" = i )); 
        let gasto= Number(prompt ("gasto do mes" = i ));

        gastoanual += gasto;
        ganhoanual += ganho;

        saldoanual = ganhoanual - gastoanual;

    }
}


  

    console.log("ganho anual:" + ganhoanual);
    console.log("gasto anual:" + gastoanual);
    console.log("saldo anual:" + saldoanual);

    if (saldoanual<0) {
        console.log("prejuizo")
    }else{
        console.log("lucro!")
    }
