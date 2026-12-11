import Card from "../components/Card";


function HealthInformation (title, day, status) {

return (
<>

<div className="container mt-4">
    <Card className="card-dark">
   <div className="d-flex align-items-center gap-4 ">
    <i className="bi bi-chevron-left"></i>
      <h1 className="playfair-display">Dag 1</h1>
   </div>
   <hr className="border-1 opacity-100"></hr>
   <h2 className="playfair-display text-center mt-4 mb-4">Pulsen går ner</h2>
   <p className="text-center montserrat">När du börjar trappa ner eller slutar snusa så börjar kroppen att återhämta sig redan från första dagen.</p>
   <p className="text-center montserrat">Det första som händer är att kroppens blodtryck och puls sjunker då nikotinhalten i blodet minskar.</p>
</Card>
</div>
<div className=" container text-white montserrat text-center mt-5">
<p>Hälsoinformationen är individuell och är olika från person till person. Informationen kommer från 1177.</p>
<p>Vill du läsa mer? Du hittar mer information hos 1177.se</p>
</div>
</>

)

}
export default HealthInformation