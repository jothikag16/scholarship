// ==========================================
// SCHOLARFIND - SCHOLARSHIP DATABASE
// Data collected from the Jothika G Excel sheet
// ==========================================


// 1. ALL COUNTRIES

const countries = {

    "north-america": [
        "Belize",
        "Canada",
        "Costa Rica",
        "El Salvador",
        "Guatemala",
        "Honduras",
        "Mexico",
        "Nicaragua",
        "Panama",
        "United States",
        "Antigua and Barbuda",
        "Bahamas",
        "Barbados",
        "Cuba",
        "Dominica",
        "Dominican Republic",
        "Grenada",
        "Haiti",
        "Jamaica",
        "Saint Kitts and Nevis",
        "Saint Lucia",
        "Saint Vincent and the Grenadines",
        "Trinidad and Tobago"
    ],

    "south-america": [
        "Argentina",
        "Bolivia",
        "Brazil",
        "Chile",
        "Colombia",
        "Ecuador",
        "Guyana",
        "Paraguay",
        "Peru",
        "Suriname",
        "Uruguay",
        "Venezuela"
    ]

};


// 2. SCHOLARSHIP INFORMATION
// Links are taken from your Excel sheet.
// Status explains whether the opportunity is suitable
// for an international Master's applicant.

const scholarships = [

    // ==========================================
    // NORTH AMERICA AND CARIBBEAN
    // ==========================================

    {
        country: "Belize",
        university: "University of Glasgow",
        name: "Caribbean Excellence Award",
        level: "Postgraduate",
        benefit: "Tuition fee award. Check the current award conditions.",
        fundingType: "Tuition Scholarship",
        status: "Restricted Eligibility",
        eligibility: "For eligible Caribbean applicants. This is not open to every nationality. Check the official nationality requirements.",
        link: "https://www.gla.ac.uk/scholarships/universityofglasgowcaribbeanexcellenceaward/"
    },

    {
        country: "Belize",
        university: "University of Belize",
        name: "Walton International Scholarship",
        level: "Not confirmed",
        benefit: "Scholarship details must be confirmed with the university.",
        fundingType: "Not confirmed",
        status: "Eligibility Not Confirmed",
        eligibility: "The Walton programme is intended for selected students from Central America and Mexico. Do not assume it is open to applicants of every nationality.",
        link: "https://ub.edu.bz/apply-now/"
    },

    {
        country: "Canada",
        university: "University of Toronto",
        name: "International Admissions and Scholarship Information",
        level: "Not confirmed",
        benefit: "The supplied link is an admissions information page, not a specific Master's scholarship.",
        fundingType: "Not confirmed",
        status: "Scholarship Not Confirmed",
        eligibility: "International admissions information is available. A specific Master's scholarship for international applicants must be identified separately.",
        link: "https://future.utoronto.ca/how-to-apply"
    },

    {
        country: "Costa Rica",
        university: "Concordia University",
        name: "Scholarships and Funding",
        level: "Various levels",
        benefit: "Different scholarships and funding opportunities may be available.",
        fundingType: "Various",
        status: "Programme Eligibility Needs Checking",
        eligibility: "This is a general scholarship and funding page. Check the individual award's degree-level and nationality requirements.",
        link: "https://www.concordia.ca/students/financial/scholarships-funding.html"
    },

    {
        country: "El Salvador",
        university: "UTEC",
        name: "Student Opportunities Abroad",
        level: "Not confirmed",
        benefit: "Not confirmed.",
        fundingType: "Not confirmed",
        status: "Country/University Mismatch",
        eligibility: "The supplied website uses the utec.edu.uy domain and appears to relate to Uruguay, not El Salvador. Verify the intended university before using this opportunity.",
        link: "https://utec.edu.uy/en/students/opportunities-abroad/"
    },

    {
        country: "Guatemala",
        university: "KU Leuven",
        name: "KU Leuven ASEAN Scholarship",
        level: "Master's",
        benefit: "Scholarship benefits depend on the official award conditions.",
        fundingType: "Scholarship",
        status: "Not Eligible Based on Listed Region",
        eligibility: "The supplied award is for eligible ASEAN applicants. Guatemala is not an ASEAN country, so this is not a suitable scholarship for applicants applying from Guatemala.",
        link: "https://www.kuleuven.be/scholarships/year/2027-2028/ku-leuven-asean-scholarship"
    },

    {
        country: "Honduras",
        university: "KU Leuven",
        name: "KU Leuven ASEAN Scholarship",
        level: "Master's",
        benefit: "Scholarship benefits depend on the official award conditions.",
        fundingType: "Scholarship",
        status: "Not Eligible Based on Listed Region",
        eligibility: "The supplied award is for eligible ASEAN applicants. Honduras is not an ASEAN country, so this is not a suitable scholarship for applicants applying from Honduras.",
        link: "https://www.kuleuven.be/scholarships/year/2027-2028/ku-leuven-asean-scholarship"
    },

    {
        country: "Mexico",
        university: "Mexican Government",
        name: "Mexican Government Excellence Scholarships",
        level: "Master's",
        benefit: "Benefits depend on the scholarship programme.",
        fundingType: "Government Scholarship",
        status: "Excluded - Not University Provided",
        eligibility: "This is a government scholarship reference, not a university-provided scholarship. It is included because it appears in your Excel sheet.",
        link: "https://oppotify.com/scholarships/master/"
    },

    {
        country: "Nicaragua",
        university: "QS",
        name: "QS Impact Academic Excellence Scholarship",
        level: "Not confirmed",
        benefit: "Check the official award details.",
        fundingType: "External Scholarship",
        status: "Eligibility Not Confirmed",
        eligibility: "The supplied link is a general scholarship listing. Confirm the current award, eligible nationalities and Master's requirements before applying.",
        link: "https://www.topuniversities.com/scholarships/qs-impact-academic-excellence-scholarship"
    },

    {
        country: "Panama",
        university: "Education.com",
        name: "Scholarships in Panama",
        level: "Various levels",
        benefit: "Different opportunities may be listed.",
        fundingType: "Scholarship Directory",
        status: "Not a Specific University Scholarship",
        eligibility: "This is a scholarship directory, not a specific university award. Check each listed opportunity separately.",
        link: "https://www.educations.com/countries/panama/scholarships"
    },

    {
        country: "United States",
        university: "University of Wisconsin-Madison",
        name: "International Scholarships",
        level: "Check individual award",
        benefit: "Depends on the individual scholarship.",
        fundingType: "Various Scholarships",
        status: "Master's Eligibility Not Confirmed",
        eligibility: "The university provides international scholarship information. Check each award to determine whether graduate Master's students are eligible.",
        link: "https://admissions.wisc.edu/international-scholarships/"
    },

    {
        country: "Antigua and Barbuda",
        university: "University of the West Indies",
        name: "Scholarships and Bursaries",
        level: "Various levels",
        benefit: "Depends on the individual award.",
        fundingType: "Various Scholarships",
        status: "Restricted Eligibility",
        eligibility: "Some UWI awards are restricted to citizens of contributing countries. Check the eligibility conditions of each award.",
        link: "https://global.uwi.edu/registry/scholarships-bursaries?"
    },

    {
        country: "Antigua and Barbuda",
        university: "American University of Antigua",
        name: "Scholarship Information",
        level: "Medical programmes",
        benefit: "Depends on the scholarship.",
        fundingType: "Institutional Scholarship",
        status: "Not Confirmed for Master's",
        eligibility: "The university's scholarship information should be checked for programme-specific eligibility. Do not assume it applies to general Master's degrees.",
        link: "https://www.auacas.org/scholarship/"
    },

    {
        country: "Bahamas",
        university: "University of The Bahamas",
        name: "Private Scholarships and Awards",
        level: "Check individual award",
        benefit: "Depends on the private scholarship.",
        fundingType: "Various Scholarships",
        status: "Eligibility Not Confirmed",
        eligibility: "The supplied page lists private scholarships and awards. Check whether each award accepts international Master's applicants.",
        link: "https://www.ub.edu.bs/admissions/scholarships-awards/private-scholarships-awards"
    },

    {
        country: "Barbados",
        university: "University of the West Indies - Cave Hill",
        name: "Postgraduate Scholarships and Funding",
        level: "Postgraduate",
        benefit: "Depends on the individual scholarship.",
        fundingType: "Postgraduate Funding",
        status: "Eligibility Needs Checking",
        eligibility: "The university provides postgraduate scholarship information. Check each award's nationality and programme requirements.",
        link: "https://www.cavehill.uwi.edu/gradstudies/scholarships-funding/scholarships/"
    },

    {
        country: "Dominica",
        university: "Commonwealth Scholarship Commission",
        name: "Commonwealth Scholarships",
        level: "Master's and other eligible programmes",
        benefit: "Depends on the scholarship scheme.",
        fundingType: "Government/International Scheme",
        status: "Restricted Eligibility - Not University Provided",
        eligibility: "Commonwealth scholarships have specific country and programme eligibility rules. This is not a university-only scholarship and is not open to every nationality.",
        link: "https://cscuk.fcdo.gov.uk/about-us/scholarships-and-fellowships/"
    },

    {
        country: "Dominican Republic",
        university: "Beca tu Futuro",
        name: "Beca tu Futuro",
        level: "Various levels",
        benefit: "Depends on the individual programme.",
        fundingType: "Government Scholarship",
        status: "Excluded - Not University Provided",
        eligibility: "This is a government scholarship portal, not a university-only scholarship. Check the official programme conditions.",
        link: "https://becas.gob.do/?tipo=1"
    },

    {
        country: "Dominican Republic",
        university: "Universidad Tecnológica del Sur",
        name: "University Scholarships",
        level: "Not confirmed",
        benefit: "Check the university's scholarship details.",
        fundingType: "University Scholarship",
        status: "Master's and International Eligibility Not Confirmed",
        eligibility: "The supplied university page provides scholarship information. Confirm whether Master's programmes and international applicants are eligible.",
        link: "https://utesur.edu.do/scholarships"
    },

    {
        country: "Grenada",
        university: "St. George's University",
        name: "Graduate School Scholarships",
        level: "Graduate",
        benefit: "Depends on the scholarship and programme.",
        fundingType: "Graduate Scholarship",
        status: "Programme Eligibility Needs Checking",
        eligibility: "Graduate scholarships are listed by the university. Confirm the specific Master's programme, international eligibility and award conditions.",
        link: "https://www.sgu.edu/school-of-graduate-studies/scholarships"
    },

    {
        country: "Jamaica",
        university: "University of the West Indies - Mona",
        name: "Postgraduate Scholarships",
        level: "Postgraduate",
        benefit: "Depends on the available award.",
        fundingType: "Postgraduate Scholarship",
        status: "Eligibility Needs Checking",
        eligibility: "The university lists postgraduate scholarship opportunities. Check each award's nationality and Master's eligibility conditions.",
        link: "https://www.mona.uwi.edu/postgrad/admissions/scholarships"
    },

    {
        country: "Saint Kitts and Nevis",
        university: "Chevening",
        name: "Chevening Scholarships",
        level: "One-year Master's",
        benefit: "Fully funded scholarship for selected eligible applicants.",
        fundingType: "Government Scholarship",
        status: "Excluded - Not University Provided",
        eligibility: "Chevening is a UK government scholarship. Applicants must meet the eligible-country and other programme requirements. It is not a university-only award.",
        link: "https://www.chevening.org/scholarships/"
    },

    {
        country: "Saint Vincent and the Grenadines",
        university: "University of Glasgow",
        name: "Caribbean Excellence Award",
        level: "Postgraduate",
        benefit: "Tuition fee award. Check the current award conditions.",
        fundingType: "Tuition Scholarship",
        status: "Restricted Eligibility",
        eligibility: "For eligible Caribbean applicants. This is not open to every nationality. Check the official nationality requirements.",
        link: "https://www.gla.ac.uk/scholarships/universityofglasgowcaribbeanexcellenceaward"
    },

    {
        country: "Trinidad and Tobago",
        university: "University of the West Indies - St. Augustine",
        name: "Postgraduate Scholarships and Bursaries",
        level: "Postgraduate",
        benefit: "Depends on the individual award.",
        fundingType: "Postgraduate Funding",
        status: "Eligibility Needs Checking",
        eligibility: "The university lists postgraduate scholarships and bursaries. Check each award's nationality, programme and application conditions.",
        link: "https://sta.uwi.edu/RESEARCH/postgraduate-scholarships-bursaries"
    },


    // ==========================================
    // SOUTH AMERICA
    // ==========================================

    {
        country: "Argentina",
        university: "FLACSO Argentina",
        name: "Scholarships and Financial Assistance",
        level: "Master's",
        benefit: "Some awards offer a reduction in monthly tuition fees.",
        fundingType: "Partial Tuition Scholarship",
        status: "International Award Eligibility Needs Confirmation",
        eligibility: "FLACSO accepts international students, but its scholarship eligibility should be confirmed directly with the university. Do not assume every award is open to all nationalities.",
        link: "https://rrii.flacso.org.ar/becas/"
    },

    {
        country: "Argentina",
        university: "Universidad Torcuato Di Tella",
        name: "Merit Scholarship for International Students",
        level: "Master's / Postgraduate",
        benefit: "Up to 20% tuition fee discount, subject to university evaluation.",
        fundingType: "Partial Tuition Scholarship",
        status: "International Applicants - Check Award Conditions",
        eligibility: "Applicants residing outside Argentina may be considered. The scholarship amount depends on academic performance and the university's evaluation.",
        link: "https://www.utdt.edu/ver_contenido.php?id_contenido=20547&id_item_menu=33007"
    },

    {
        country: "Bolivia",
        university: "Not confirmed",
        name: "No confirmed scholarship in the Excel sheet",
        level: "Not confirmed",
        benefit: "Not available.",
        fundingType: "Not confirmed",
        status: "No Verified Opportunity",
        eligibility: "Your Excel sheet does not identify a university or an official scholarship link for this country.",
        link: ""
    },

    {
        country: "Brazil",
        university: "FGV EAESP",
        name: "Academic Master's Scholarships",
        level: "Master's",
        benefit: "Scholarship support may include tuition assistance, depending on the programme and selection.",
        fundingType: "Tuition Scholarship",
        status: "International Eligibility Needs Confirmation",
        eligibility: "The university provides scholarship information for its programmes. Confirm whether international applicants are eligible for the specific Master's award.",
        link: "https://eaesp.fgv.br/en/scholarships"
    },

    {
        country: "Chile",
        university: "Universidad de Chile - Institute of International Studies",
        name: "Partial Scholarships 2027",
        level: "Master's",
        benefit: "Partial tuition scholarships. Check the official 2027 call for award details.",
        fundingType: "Partial Tuition Scholarship",
        status: "International Eligibility Needs Confirmation",
        eligibility: "The supplied link refers to a 2027 partial scholarship announcement. Confirm nationality and residence requirements before applying.",
        link: "https://iei.uchile.cl/noticias/247320/iei-abre-postulaciones-a-becas-parciales-2027"
    },

    {
        country: "Colombia",
        university: "Universidad de los Andes",
        name: "Postgraduate Excellence Scholarships",
        level: "Postgraduate",
        benefit: "Scholarship coverage depends on the programme and selection.",
        fundingType: "Postgraduate Scholarship",
        status: "Restricted Eligibility May Apply",
        eligibility: "The university provides postgraduate excellence scholarships. Some awards have regional nationality or education requirements. Check the exact award rules before applying.",
        link: "https://apoyofinanciero.uniandes.edu.co/component/content/article/becas-de-excelencia-posgrado?catid=2&highlight=WyJiZWNhcyJd"
    },

    {
        country: "Ecuador",
        university: "Universidad de las Artes",
        name: "Undergraduate Scholarships",
        level: "Undergraduate",
        benefit: "Depends on the university's undergraduate scholarship programme.",
        fundingType: "Undergraduate Scholarship",
        status: "Not Suitable for Master's",
        eligibility: "The supplied link is specifically for undergraduate scholarships. It should not be presented as a Master's scholarship.",
        link: "https://www.uartes.edu.ec/sitio/en/becas-pregrado"
    },

    {
        country: "Ecuador",
        university: "Universidad San Francisco de Quito",
        name: "Scholarships and Financial Assistance",
        level: "Check individual programme",
        benefit: "Depends on the scholarship and programme.",
        fundingType: "Various Scholarships",
        status: "Master's International Eligibility Needs Confirmation",
        eligibility: "The university provides scholarship and financial assistance information. Confirm whether the specific award applies to Master's students and international applicants.",
        link: "https://www.usfq.edu.ec/en/admissions/scholarships-and-assistance"
    },

    {
        country: "Guyana",
        university: "Texila American University",
        name: "Financial Aid and Scholarships",
        level: "Check individual programme",
        benefit: "Depends on the financial aid opportunity.",
        fundingType: "Financial Assistance",
        status: "Master's Eligibility Needs Confirmation",
        eligibility: "The university provides financial aid information. Check the specific programme, international eligibility and scholarship conditions.",
        link: "https://tau.edu.gy/financial-aid/"
    },

    {
        country: "Peru",
        university: "Pontifical Catholic University of Peru (PUCP)",
        name: "Postgraduate Scholarships",
        level: "Postgraduate",
        benefit: "Depends on the available scholarship.",
        fundingType: "Postgraduate Scholarship",
        status: "International Eligibility Needs Confirmation",
        eligibility: "The university provides postgraduate scholarship information. Check each award's nationality, programme and admission requirements.",
        link: "https://posgrado.pucp.edu.pe/becas/"
    }

];



// 3. GET COUNTRY FROM URL


const urlParams = new URLSearchParams(window.location.search);

const selectedCountry = urlParams.get("country");

const countryTitle = document.getElementById("countryTitle");

const scholarshipContainer =
    document.getElementById("scholarshipContainer");



// 4. DISPLAY SCHOLARSHIPS


function displayScholarships() {

    // Check whether a country was selected

    if (!selectedCountry) {

        countryTitle.textContent = "Scholarships";

        scholarshipContainer.innerHTML = `
            <div class="no-scholarships">
                <h3>Please select a country first.</h3>
                <a href="index.html">Go to Homepage</a>
            </div>
        `;

        return;
    }


    // Display selected country name

    countryTitle.textContent =
        "Scholarships in " + selectedCountry;


    // Find scholarships for selected country

    const countryScholarships = scholarships.filter(
        function(item) {

            return item.country.toLowerCase() ===
                   selectedCountry.toLowerCase();

        }
    );


    // Check whether scholarships are available

    if (countryScholarships.length === 0) {

        scholarshipContainer.innerHTML = `
            <div class="no-scholarships">

                <h3>No scholarship links available yet.</h3>

                <p>
                    We have not added a verified university scholarship
                    for ${selectedCountry} yet.
                </p>

            </div>
        `;

        return;
    }


    // Clear previous cards

    scholarshipContainer.innerHTML = "";


    // Create scholarship cards

    countryScholarships.forEach(function(item) {

        const scholarshipCard =
            document.createElement("div");

        scholarshipCard.classList.add("scholarship-card");


        scholarshipCard.innerHTML = `

            <h3>${item.name}</h3>

            <p>
                <strong>University:</strong>
                ${item.university}
            </p>

            <p>
                <strong>Study Level:</strong>
                ${item.level}
            </p>

            <p>
                <strong>Funding Type:</strong>
                ${item.fundingType}
            </p>

            <p>
                <strong>Benefits:</strong>
                ${item.benefit}
            </p>

            <p>
                <strong>Eligibility:</strong>
                ${item.eligibility}
            </p>

            <p class="scholarship-status">
                <strong>Verification Status:</strong>
                ${item.status}
            </p>

            ${
                item.link
                ?
                `
                    <a
                        href="${item.link}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="scholarship-link"
                    >
                        View Official / Source Information →
                    </a>
                `
                :
                `
                    <p>
                        <strong>Application Link:</strong>
                        Not available
                    </p>
                `
            }

        `;


        scholarshipContainer.appendChild(scholarshipCard);

    });

}
displayScholarships();