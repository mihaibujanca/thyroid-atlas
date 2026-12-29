const refs=[
 ['Hashimoto’s thyroiditis · American Thyroid Association','https://www.thyroid.org/hashimotos-thyroiditis/'],
 ['Hashimoto thyroiditis · Evidence-based guide to etiology, diagnosis and treatment','https://pmc.ncbi.nlm.nih.gov/articles/PMC9478900/'],
 ['Cellular and molecular basis of thyroid autoimmunity','https://pmc.ncbi.nlm.nih.gov/articles/PMC9142813/'],
 ['Thyroid hormone synthesis and secretion · Endotext','https://www.ncbi.nlm.nih.gov/books/NBK285550/'],
 ['Homeostatic control of the thyroid–pituitary axis','https://pmc.ncbi.nlm.nih.gov/articles/PMC4653296/'],
 ['Metabolism of thyroid hormone · Endotext','https://www.ncbi.nlm.nih.gov/books/NBK285545/'],
 ['Cellular action of thyroid hormone · Endotext','https://www.ncbi.nlm.nih.gov/books/NBK285568/'],
 ['Adult hypothyroidism · Endotext','https://www.ncbi.nlm.nih.gov/books/NBK285561/'],
 ['Resolution of hypothyroidism restores cold-induced thermogenesis in humans','https://pmc.ncbi.nlm.nih.gov/articles/PMC6482913/'],
 ['Thyroid hormone in metabolism and metabolic syndrome','https://pmc.ncbi.nlm.nih.gov/articles/PMC7238803/'],
 ['Pharmacokinetics of levothyroxine · Review','https://pmc.ncbi.nlm.nih.gov/articles/PMC6193522/'],
 ['Guidelines for the treatment of hypothyroidism · ATA task force','https://pmc.ncbi.nlm.nih.gov/articles/PMC4267409/'],
 ['Persistent symptoms after initiation of levothyroxine · Retrospective study','https://pubmed.ncbi.nlm.nih.gov/37913925/'],
 ['Cardiac manifestations of endocrine disease','https://pmc.ncbi.nlm.nih.gov/articles/PMC5729684/'],
 ['Dermatologic manifestations of thyroid disease · Review','https://pmc.ncbi.nlm.nih.gov/articles/PMC10214500/'],
 ['Thyroid autoimmunity and the role of anti-thyroid antibodies','https://pmc.ncbi.nlm.nih.gov/articles/PMC5422478/'],
 ['Neuroendocrine causes of amenorrhea · An update','https://pmc.ncbi.nlm.nih.gov/articles/PMC4333037/'],
 ['Sodium coordination and transport by the sodium–iodide symporter','https://pmc.ncbi.nlm.nih.gov/articles/PMC5027462/'],
 ['Thyroxine structure · ChEBI','https://www.ebi.ac.uk/chebi/CHEBI%3A30660'],
 ['Triiodothyronine structure · PubChem','https://pubchem.ncbi.nlm.nih.gov/compound/L-Triiodothyronine'],
 ['Thyroid function tests · American Thyroid Association','https://www.thyroid.org/thyroid-function-tests/']
];
const articles={
immune:['Loss of immune tolerance','Normally, immune checkpoints keep lymphocytes that recognize thyroid proteins under control. In Hashimoto’s, that tolerance can fail. The initiating events vary and remain incompletely understood.',[
 ['Antigen presentation','Dendritic cells take up thyroid material, including thyroglobulin (Tg) and thyroid peroxidase (TPO). Peptides displayed on MHC class II, together with co-stimulation, can activate autoreactive CD4⁺ helper T cells. Genetic susceptibility, including HLA variation, affects this process.'],
 ['Local amplification','Th1 cells release interferon-γ. Inflamed thyrocytes can express more antigen-presenting molecules and secrete chemokines such as CXCL10 that recruit other lymphocytes. Regulatory T cells normally restrain these responses.'],
 ['Two interacting pathways','Cytotoxic T cells can kill follicular cells. B cells present antigen and can become antibody-secreting plasma cells. Immune infiltration and tissue injury vary greatly among individuals.'],
 ['Why the labs can look normal','Residual follicles still synthesize T4. Small changes in pituitary drive can sustain circulating hormone levels. Anti-TPO can be detectable long before production fails, and some people never develop overt hypothyroidism.']
 ],['cd8','bcell','feedback'],[2,15,1]],
cd8:['Cytotoxic T-cell injury','A CD8⁺ T cell recognizes a specific peptide bound to MHC class I on the surface of a target thyrocyte.',[
 ['The immune synapse','Recognition through the T-cell receptor focuses cytotoxic granules toward the target. Perforin enables granzymes to reach the cytosol, where they can activate a programmed cell-death cascade.'],
 ['Another route to apoptosis','Fas ligand can engage Fas on susceptible cells, recruiting adaptor proteins and activating caspase-8. Inflammatory cytokines can change susceptibility. The relative contribution of each pathway in human thyroiditis is uncertain.'],
 ['From one cell to the whole gland','Repeated injury and remodeling can leave fewer functioning follicles. The dimmed cells in this illustration represent lost secretory reserve across the gland. They are a schematic, not a histological measurement.']
 ],['immune','feedback','bcell'],[2,15]],
bcell:['B cells and anti-TPO','B cells can capture thyroid antigens through their antigen receptors. They can also present processed peptides to helper T cells.',[
 ['Antibody production','With T-cell help, including CD40 signaling, activated B cells can undergo class switching and affinity maturation. Plasma cells release antibodies against TPO or thyroglobulin.'],
 ['A clue to cause','Anti-TPO supports an autoimmune origin. Antibodies may participate in complement activation and antibody-dependent injury, while T-cell responses are central to tissue damage. The serum titer cannot tell you how many follicles remain.'],
 ['An experiment','Select Preserved function in the sandbox. Compare the anti-TPO curve with the untreated course. The antibody curves are deliberately identical while the injury rates differ.']
 ],['ab','cd8','sand'],[0,2,15]],
synthesis:['Making thyroid hormone','A thyroid follicle is a hollow sphere. Its epithelial cells have a basal surface facing the blood supply and an apical surface facing the colloid.',[
 ['Capture iodide','The basolateral sodium–iodide symporter (NIS) imports two Na⁺ ions with one I⁻. The Na⁺/K⁺ ATPase uses ATP to maintain the sodium gradient. Apical transporters including pendrin move iodide into the lumen.'],
 ['Build the scaffold','Rough ER and Golgi process thyroglobulin. The cell secretes this large protein into the follicle lumen. It carries tyrosine residues that can be iodinated.'],
 ['Organify and couple','DUOX2 supplies hydrogen peroxide. At the apical membrane, TPO catalyzes oxidation and iodination of tyrosyl residues to MIT and DIT. Coupling two DIT residues forms T4. An MIT donor coupled to a DIT acceptor gives T3. Both products remain on thyroglobulin.'],
 ['Retrieve the hormone','TSH promotes endocytosis of colloid. Lysosomal proteases digest thyroglobulin, liberating T4 and T3. Transporters including MCT8 facilitate release into blood. Iodotyrosine deiodinase salvages iodide from residual MIT and DIT.']
 ],['layer3','tpo','dio','feedback'],[3,5,17]],
feedback:['How the brain senses T4','The hypothalamus, pituitary and thyroid form a negative feedback loop. A modest fall in an individual’s free T4 can drive a much larger relative rise in TSH.',[
 ['Hypothalamus → pituitary','TRH from hypothalamic neurons travels through portal blood to anterior pituitary thyrotrophs. TRH receptor signaling through Gq, phospholipase C and intracellular calcium stimulates TSH secretion.'],
 ['Pituitary → follicle','TSH binds the basolateral TSH receptor, a G-protein-coupled receptor. Gs activates adenylyl cyclase, raising cAMP and activating PKA. This promotes iodide uptake and hormone synthesis and release. A smaller gland has less maximum capacity.'],
 ['Hormone → brain','Local type 2 deiodinase converts T4 to T3. T3 signaling through nuclear receptors, especially TRβ2 in the central axis, suppresses TSH and TRH production. Lower hormone availability releases this brake.'],
 ['Why “subclinical”?','In primary hypothyroidism, high TSH with free T4 still in range is called subclinical. This biochemical term does not tell you whether someone feels symptoms. High TSH with low free T4 is the classic overt pattern.']
 ],['layer0','tsh','synthesis','labs'],[4,5,7]],
dio:['Converting T4 to T3','T4 carries four iodine atoms. Removing a specific outer ring iodine yields T3, which binds thyroid hormone receptors more avidly.',[
 ['Activation','D1 and D2 are selenoenzymes that can catalyze outer ring deiodination. D1 contributes to circulating T3, while D2 supplies intracellular T3 in tissues including brain, pituitary and brown fat.'],
 ['Inactivation','D3 removes an inner ring iodine from T4, yielding reverse T3, or from T3 to form T2. Transporters, enzyme activity and receptor expression help determine local action. A blood test cannot directly measure that action.'],
 ['Try it','Switch between the two structures. The model uses a single conversion factor to approximate processes that actually differ by tissue, substrate availability and illness.']
 ],['layer4','nucleus','t3'],[5,6,18,19]],
nucleus:['T3 and gene expression','After transport into a target cell, T3 can bind nuclear thyroid hormone receptors, including TRα and TRβ isoforms.',[
 ['DNA recognition','At many positively regulated genes, thyroid hormone receptors form heterodimers with RXR and recognize thyroid hormone response elements in DNA. Unliganded receptors can recruit corepressors and histone deacetylases.'],
 ['Ligand binding','T3 changes receptor conformation. Corepressor release and coactivator recruitment alter chromatin and transcription. Regulation of negatively controlled genes such as TSHβ is more complex.'],
 ['Different tissues, different effects','Changes in gene expression can affect calcium cycling, mitochondrial metabolism and lipid turnover. A serum free T3 result does not specify the nuclear signal in any one organ.']
 ],['dio','sym','feedback'],[6,9]],
tx:['What added T4 changes','Levothyroxine provides T4 from outside the gland. It can restore hormone supply even when immune injury persists.',[
 ['A second source of T4','The simulation adds a constant input to endogenous secretion at day 1,600 in the treatment scenario. The input is expressed relative to healthy production. There is no conversion to a clinical dose.'],
 ['Why time matters','With a roughly seven-day T4 half-life, a fixed input into a simple pool reaches about 97% of its final increment after five half-lives. Feedback and residual gland output change the actual trajectory. TSH typically takes several weeks to equilibrate.'],
 ['Why symptoms can persist','Symptoms can lag biochemical recovery. Other medical conditions, sleep, mental health and other factors may contribute. Persistent symptoms with normal TSH do not establish impaired conversion or a need for more hormone.'],
 ['Test the delay','In the untreated sandbox, add T4 and advance six weeks. Inspect trends to see how T4, TSH and the modeled tissue signal respond on different timescales.']
 ],['layer4','dio','feedback','sand'],[10,11,12]],
thyroid:['Thyroid anatomy','The gland lies in the lower anterior neck. Two lobes sit on either side of the upper trachea and usually connect through a bridge called the isthmus.',[
 ['A gland made of follicles','Blood vessels surround small epithelial spheres. Each sphere encloses a lumen of stored, iodinated protein. Inflammation can enlarge the gland. Progressive tissue loss can instead leave an atrophic gland.'],
 ['From gross anatomy to physiology','The inset shows a follicle at a larger scale. The displayed tissue percentage is functional capacity, not a prediction of thyroid volume.']
 ],['layer2','synthesis','immune'],[1,3]],
colloid:['Colloid and stored hormone','The amber center depicts follicular colloid, a protein-rich extracellular reservoir containing thyroglobulin.',[
 ['Why storage matters','Hormone precursors and coupled T4 and T3 remain attached to thyroglobulin until uptake and proteolysis release them. The animation uses illustrative particles and colors.'],
 ['Transient hormone excess','Follicular injury can release preformed hormone. A temporary rise in circulating hormone can suppress TSH even while the gland loses capacity. This is destructive thyrotoxicosis, sometimes called hashitoxicosis. Try the Transient hormone leak scenario.']
 ],['synthesis','sand'],[1,3]],
tpo:['Thyroid peroxidase','TPO is a heme-containing enzyme at the apical surface of follicular cells and an important thyroid autoantigen.',[
 ['Two chemical jobs','Using peroxide generated by the DUOX system, TPO enables iodide oxidation, incorporation of iodine into tyrosine residues on thyroglobulin and oxidative coupling to form hormone.'],
 ['What the antibody test sees','The assay detects circulating antibodies that bind TPO. It does not measure catalytic activity, remaining cell mass or the rate of hormone production.']
 ],['synthesis','bcell','ab'],[3,15]]
};
const aliases={cell:'synthesis',nis:'synthesis',tg:'synthesis',lys:'synthesis',hormone:'dio',trh:'feedback',larynx:'thyroid',isthmus:'thyroid',follicles:'thyroid'};
const labText={
tsh:['Thyroid-stimulating hormone','Pituitary output reflects feedback over time. In primary gland failure, rising TSH can be the earliest abnormality. Check free T4 to distinguish the subclinical and overt patterns. TSH can also lag after a sudden change.','feedback'],
t4:['Free thyroxine','Most circulating T4 is protein-bound. Free T4 measures the small unbound fraction. Interpret a low result alongside TSH. High TSH supports primary gland failure, while a low or inappropriately normal TSH calls for another explanation.','synthesis'],
t3:['Free triiodothyronine','T3 comes from thyroid secretion and peripheral conversion. It may stay within range even in hypothyroidism. Free T3 is not a primary test for diagnosing hypothyroidism, and it cannot measure intracellular signaling.','dio'],
ab:['Anti-TPO antibodies','A positive result supports thyroid autoimmunity. It does not determine symptom severity or replacement needs. In this example antibody levels follow a separate illustrative curve, independent of the tissue loss equation.','bcell']
};
const symptoms=[
 ['Cold intolerance','Thermogenesis','Thyroid hormone supports basal energy turnover and adaptive heat production. Less heat at rest or during cold exposure can make a cool room feel uncomfortable.','In brown adipocytes, sympathetic signaling can induce D2. Local T3 supports UCP1 expression. UCP1 dissipates the mitochondrial proton gradient as heat. This is one route among several, and its contribution differs across people.','Human studies support reduced cold-induced heat production in hypothyroidism. They do not assign all cold sensitivity to brown fat.',[8,9]],
 ['Fatigue and exercise intolerance','Skeletal muscle','Lower cardiac output and changes in muscle energy metabolism can reduce exercise capacity. Fatigue also depends on sleep, mood and many other conditions.','T3 regulates proteins involved in oxidative metabolism and calcium handling. Changes in mitochondrial function, ATP turnover and muscle fiber phenotype may contribute to reduced endurance.','The mechanisms overlap. Neither a TSH value nor the tissue index can identify the cause of fatigue.',[7,9,12]],
 ['Slower heart rate','Heart','Reduced thyroid signaling can slow the sinus node. Slower heart rate and weaker contraction can both reduce cardiac output.','T3 regulates pacemaker ion currents and adrenergic responsiveness. In working myocardium it also influences myosin isoforms and SERCA-dependent calcium reuptake, affecting contraction and relaxation.','Resting pulse may also be normal. Fitness, drugs and conduction disease can change the pulse independently.',[7,13]],
 ['Brain fog','Central nervous system','Attention, memory and processing speed can be affected in overt hypothyroidism. Symptoms may be hard to distinguish from depression or poor sleep.','Transport across brain barriers and local T4 conversion by glial D2 influence neuronal T3 availability. Thyroid receptors affect transcription in neural cells. No single molecular route explains subjective brain fog.','A plausible biological link with limited ability to predict individual cognition.',[5,6,7]],
 ['Weight gain and puffiness','Connective tissue','Lower energy expenditure can shift energy balance. Some weight gain reflects salt and water retention. Severe disease can cause nonpitting swelling called myxedema.','Hydrophilic glycosaminoglycans, including hyaluronic acid, accumulate in interstitial tissue and retain water. This is different from increased fat mass.','The model does not convert TSH into kilograms or distinguish causes of swelling.',[7,9]],
 ['Constipation','Gut motility','Slower gastrointestinal transit allows more time for water absorption and can produce infrequent hard stools.','Altered smooth muscle function and enteric neural activity are proposed contributors. The precise pathway from thyroid receptor signaling to transit time remains incompletely resolved.','Diet, medications and other disorders also influence transit.',[7]],
 ['Elevated LDL cholesterol','Liver','The liver clears fewer LDL particles from plasma when thyroid hormone action falls. LDL cholesterol can rise even without a noticeable symptom.','Hepatic T3 signaling through TRβ affects LDL receptor expression and cholesterol turnover. Reduced receptor-mediated uptake lengthens the time LDL spends in circulation.','LDL is a laboratory finding with many determinants. A lipid panel measures the outcome directly.',[7,9]],
 ['Dry skin and hair shedding','Skin and follicles','Reduced sweating and altered epidermal renewal contribute to dry skin. Hair follicles can shift out of active growth, leading to diffuse shedding.','Keratinocytes and hair follicles respond to thyroid hormone. Changes in keratinocyte differentiation and the anagen–telogen cycle can outlast the initial endocrine disturbance.','Hair changes can lag by months. Iron deficiency and other conditions can produce similar shedding.',[7,14]],
 ['Weakness and cramps','Skeletal muscle','Proximal weakness can make stairs or lifting difficult. Cramps and delayed relaxation may accompany thyroid-related myopathy.','Changes in myosin expression, energy metabolism and sarcoplasmic reticulum calcium handling can alter the contraction–relaxation cycle. Creatine kinase can rise with muscle injury.','Symptoms and enzyme elevations vary. These findings do not establish a thyroid cause by themselves.',[7]],
 ['Menstrual changes','Reproductive axis','Thyroid dysfunction can disturb ovulation and alter bleeding patterns. Both cycle length and flow may change.','In some cases of primary hypothyroidism, increased TRH can stimulate prolactin release. High prolactin can disrupt pulsatile GnRH signaling and downstream gonadotropin release. Other mechanisms also contribute.','This is one possible pathway. Many people with hypothyroidism have normal prolactin and regular cycles.',[7,16]]
];
const cases=[
 ['typical',410,'What does this combination support?',['Overt primary hypothyroidism','Autoimmunity with preserved thyroid function','Destructive thyrotoxicosis'],1,'Anti-TPO is high, yet TSH and free T4 are within the example intervals. There is evidence of autoimmunity without biochemical hypothyroidism. The antibody result alone cannot predict when or whether the gland will fail.','bcell'],
 ['untreated',1035,'Why can TSH rise before free T4 leaves its reference interval?',['The pituitary responds to changes within the population interval.','Anti-TPO directly stimulates the TSH receptor.','The thyroid releases TSH as follicles break down.'],0,'The hypothalamus and pituitary respond to a change around an individual set point. Higher TSH can sustain secretion from the remaining thyroid tissue. This pattern is consistent with subclinical primary hypothyroidism.','feedback'],
 ['untreated',1500,'A fictional patient reports cold sensitivity. Which pathway best fits these results?',['TSH directly inhibits brown fat.','Anti-TPO blocks heat production in muscle.','Reduced thyroid hormone signaling can lower heat production.'],2,'High TSH with low free T4 is the overt primary pattern. Less thyroid hormone action can reduce energy turnover and adaptive thermogenesis. This is a plausible contributor, not proof of the cause of the symptom.','sym0'],
 ['leak',409,'The gland is losing follicles. Why might free T4 temporarily rise?',['Loss of TPO increases de novo hormone synthesis.','Damaged follicles can release preformed hormone.','A high TSH is stimulating extra hormone production.'],1,'The simulated leak releases stored hormone, which suppresses TSH. This transient pattern is called hashitoxicosis. In clinical practice, these blood tests alone cannot distinguish destructive release from increased synthesis.','colloid'],
 ['typical',1660,'Added T4 began 60 days ago. What can you conclude?',['Restored feedback can coexist with persistent autoimmunity.','A positive anti-TPO means replacement has failed.','Normal TSH proves that every symptom has resolved.'],0,'Added T4 restores free T4 and reduces pituitary drive in this case. It does not erase the autoimmune process. Symptoms require their own assessment even after biochemical recovery.','tx']
];
