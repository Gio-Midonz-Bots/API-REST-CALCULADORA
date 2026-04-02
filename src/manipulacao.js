function createRequest(){
    return new XMLHttpRequest();
}

function configuraRequestParaCalculo(request, callback){
    request.onreadystatechange = callback;
    request.open('POST', 'http://localhost:3000/api/calculate');
    request.setRequestHeader('Content-Type', 'application/json');
    
}


function capturarDadosForm(){
    var inputHeight = document.querySelector('input#altura');
    var inputWeight = document.querySelector('input#peso');

    var height = inputHeight.value;
    var weight = inputWeight.value;

    return {
        height, weight
    };
}

function renderImc(person){
    var spanImc = document.querySelector('span#imc');
    spanImc.innerHTML = person.imc + ", " + person.imcCategory;
}

window.onload = function() {
    var btn = document.querySelector('.data .form button');

        btn.addEventListener('click', function(){
            var data = capturarDadosForm();
            var request = createRequest();
            configuraRequestParaCalculo(request, function(){
                if(this.readyState == 4){
                    if(this.status == 200){
                        renderImc(JSON.parse(this.responseText));
                    }

                }
            });
            request.send(JSON.stringify(data));
    });  
    renderImc({
        imc: 0.00,
        imcDescription: "Não calculado"
    })         
}
