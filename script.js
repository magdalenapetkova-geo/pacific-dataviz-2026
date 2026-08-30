
const seaLevelData = [
    { country: "American Samoa", value: 1200, emissions: 3.2 },
    { country: "Cook islands", value: 1200 , emissions: 5.2},
    { country: "Fiji", value: 1400 , emissions: 1.2},
    { country: "French Polynesia", value: 1100 , emissions: 3.8},
    { country: "Guam", value: 1400 , emissions: 3.2},
    { country: "Kiribati", value: 1300 , emissions: 6.2},
    { country: "Marshall islands", value: 1200 , emissions: 2.2},
    { country: "Federated State of Micronesia", value: 1600, emissions: 3.6 },
    { country: "Nauru", value: 1500 , emissions: 4.2},
    { country: "New Caledonia", value: 1500 , emissions: 3.0},
    { country: "Niue", value: 1700 , emissions: 3.2},
    { country: "Northern Mariana Islands", value: 1100 , emissions: 5.2},
    { country: "Palau", value: 1200, emissions: 5.2 },
    { country: "Papua New Guinea", value: 1300, emissions: 3.2},
    { country: "Samoa", value: 1400 , emissions: 3.2},
    { country: "Solomon islands", value: 1700 , emissions: 3.2},
    { country: "Tokelau", value: 1500 , emissions: 3.2},
    { country: "Tonga", value: 1700, emissions: 3.2 },
    { country: "Tuvalu", value: 1500, emissions: 3.2 },
    { country: "Vanuatu", value: 1400 , emissions: 3.2},
    { country: "Wallis and Futuna", value: 1400 , emissions: 3.2}
];
const barChart =
    document.querySelector("#bar-chart");
const maxValue =
    Math.max(
        ...seaLevelData.map(item => item.value)
    );
seaLevelData.forEach(item => {
    const wrapper =
        document.createElement("div");
    wrapper.className =
        "bar-wrapper";
    const bar =
        document.createElement("div");
    bar.className =
        "bar";
    const barHeight =
        (item.value / maxValue) * 100;
    bar.style.height =
        `${barHeight}%`;
    const countryLabel =
        document.createElement("div");
    countryLabel.className =
        "country-label";
    countryLabel.textContent =
        item.country;
    const tooltip =
        document.createElement("div");
    tooltip.className =
        "tooltip";
    tooltip.innerHTML = `
        <strong>${item.country}</strong>
        <span>+${item.value} mm</span>
    `;
    wrapper.appendChild(tooltip);
    wrapper.appendChild(bar);
    wrapper.appendChild(countryLabel);
    barChart.appendChild(wrapper);
});
const heroTitle = document.querySelector(".hero-title");
const title = document.querySelector(".hero-title h1");
const subtitle = document.querySelector(".hero-title h2");
const scrollIndicator = document.querySelector(".scroll-indicator");
const waves = document.querySelector(".waves");
const emissionsChart =
    document.querySelector("#emissions-chart");

const years = [
    1970, 1971, 1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979,
    1980, 1981, 1982, 1983, 1984, 1985, 1986, 1987, 1988, 1989,
    1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999,
    2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009,
    2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019,
    2020, 2021, 2022, 2023, 2024
];
const emissionsData = {
    "American Samoa": [
        0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2,
        0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2,
        0.2, 0.2, 0.2, 0.2, 0.2, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2,
        0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2,
        0.2, 0.2, 0.2, 0.2, 0.2
    ],

    "Fiji": [
        2.6, 2.6, 2.6, 2.9, 3.2, 2.9, 2.9, 3.0, 2.9, 3.0,
        3.1, 3.1, 3.0, 2.7, 2.5, 2.6, 2.6, 2.5, 2.4, 2.6,
        2.8, 2.6, 2.8, 2.9, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1,
        3.3, 3.4, 3.1, 3.3, 3.8, 3.5, 3.6, 3.5, 3.0, 2.7,
        3.4, 2.9, 2.8, 3.0, 2.7, 2.8, 2.8, 2.8, 2.9, 3.0,
        2.3, 2.6, 2.7, 2.9, 3.0
    ],

    "French Polynesia": [
        1.7, 1.6, 1.7, 1.8, 2.1, 1.8, 1.7, 1.7, 1.7, 1.7,
        1.8, 2.5, 3.0, 3.7, 4.7, 4.4, 4.7, 5.2, 5.0, 4.8,
        4.6, 4.7, 4.7, 4.7, 3.8, 3.6, 3.5, 3.6, 3.7, 3.6,
        3.4, 3.8, 3.9, 4.1, 3.8, 4.0, 3.7, 3.9, 4.0, 3.8,
        4.0, 3.9, 3.8, 4.0, 3.9, 4.0, 4.0, 3.5, 3.1, 3.2,
        2.9, 2.6, 3.7, 3.7, 3.8
    ],

    "Guam": [
        0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2,
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1
    ],

    "Kiribati": [
        0.5,0.5,0.5,0.6,0.7,0.6,0.6,0.6,0.6,0.7,
        0.7,0.7,0.7,0.7,0.4,0.4,0.4,0.5,0.4,0.4,
        0.4,0.4,0.5,0.5,0.5,0.4,0.4,0.4,0.4,0.4,
        0.6,0.5,0.7,0.7,0.7,0.9,0.9,0.8,0.9,0.8,
        0.8,0.7,0.7,0.8,0.8,0.8,0.8,0.8,0.9,0.9,
        0.8,0.9,0.8,0.8,0.9
    ],

    "Marshall Islands": [
        0.0, 0.0, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1,
        0.1, 0.1, 0.1, 0.1, 0.1
    ],

    "Micronesia, Federated State of": [
        0.5, 0.5, 0.5, 0.5, 0.4, 0.4, 0.3, 0.3, 0.3, 0.3,
        0.3, 0.4, 0.4, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4,
        0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 
        0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 
        0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.5, 0.4, 0.4, 0.5, 
        0.5, 0.5, 0.5, 0.5, 0.5 
    ],

    "Nauru": Array(55).fill(0.1),

    "New Caledonia": [
        12.6,12.1,11.8,13.1,14.5,12.1,11.6,12.0,12.0,12.5,
        13.1,12.6,9.1,8.6,8.9,11.1,10.6,11.3,10.9,11.2,
        10.9,11.4,11.2,11.2,11.2,10.1,10.9,10.0,9.6,9.1,
        11.1,11.1,12.0,12.9,11.5,12.3,12.2,12.3,11.8,11.7,
        14.6,14.4,14.3,15.4,18.3,17.4,18.6,16.8,22.8,22.0,
        21.4,17.6,17.4,18.1,18.4
    ],

    "Northern Mariana Islands": Array(55).fill(0.1),

    "Palau": [
        190.6,184.2,177.7,172.6,170.8,171.2,172.0,173.0,174.2,175.6,
        176.6,177.3,172.0,174.3,188.0,148.3,157.8,161.8,151.6,155.1,
        153.6,149.0,133.1,133.0,194.3,148.7,136.3,149.0,131.6,137.6,
        116.8,128.3,77.4,91.3,80.5,93.0,92.0,75.8,77.9,122.1,
        119.9,136.4,209.5,106.6,74.6,70.5,67.5,70.5,72.2,74.5,
        75.1,78.1,82.4,82.5,86.7
    ],

    "Papua New Guinea": [
        1.1, 1.1, 1.1, 1.2, 1.3, 1.2, 1.1, 1.2, 1.1, 1.2, 
        1.2, 1.2, 1.1, 1.1, 1.1, 1.1, 1.1, 1.2, 1.1, 1.1,
        1.3, 1.2, 1.3, 1.3, 1.2, 1.2, 1.2, 1.1, 1.7, 1.2,
        1.3, 1.2, 1.3, 1.3, 1.4, 1.5, 1.6, 1.4, 1.4, 1.2,
        1.0, 1.0, 0.9, 1.0, 1.1, 1.2, 1.3, 1.1, 1.0, 1.0,
        1.0, 1.0, 1.0, 1.0, 1.0
    ],

    "Samoa": [
        1.1, 1.1, 1.1, 1.2, 1.3, 1.2, 1.2, 1.2, 1.2, 1.3,
        1.3, 1.3, 1.4, 1.4, 1.5, 1.5, 1.4, 1.6, 1.6, 1.7,
        1.7, 1.8, 1.7, 1.8, 1.8, 1.7, 1.7, 1.7, 1.8, 1.7,
        2.0, 2.1, 2.2, 2.2, 2.2, 2.2, 2.2, 2.3, 2.3, 2.3,
        2.4, 2.5, 2.5, 2.5, 2.5, 2.8, 2.8, 2.5, 2.6, 2.6,
        2.2, 2.5, 2.4, 2.3, 2.4
    ],

    "Solomon Islands": [
        0.8, 0.9, 0.9, 1.0, 1.1, 1.0, 1.0, 1.0, 1.0, 1.0, 
        1.1, 1.2, 1.1, 1.1, 1.0, 1.0, 0.8, 0.9, 0.9, 0.9, 
        0.9, 0.9, 0.9, 0.9, 0.9, 0.8, 0.8, 0.8, 0.8, 0.8,
        0.9, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 
        1.1, 1.1, 1.0, 1.1, 1.0, 0.9, 0.9, 0.8, 0.8, 0.8,
        0.8, 0.8, 0.8, 0.7, 0.8
    ],

    "Tonga": [
        0.8, 0.8, 0.8, 0.9, 1.0, 1.0, 1.0, 1.1, 1.3, 1.3,
        1.4, 1.6, 1.5, 1.4, 1.2, 1.4, 1.3, 1.7, 1.9, 2.0,
        1.9, 2.0, 2.1, 2.1, 2.5, 2.2, 2.4, 2.4, 2.5, 2.5,
        2.0, 2.0, 2.1, 2.3, 2.1, 2.2, 2.3, 2.1, 2.2, 2.3,
        2.2, 2.2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.5, 2.7,
        2.9, 3.1, 2.7, 2.7, 2.8
    ],

    "Tuvalu": [
        0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 
        0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 
        0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 
        0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 
        0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, 0.4, 0.4,
        0.4, 0.4, 0.4, 0.4, 0.4
    ],

    "Vanuatu": [
        3.4, 3.5, 3.5, 3.8, 4.1, 3.9, 3.9, 3.7, 3.5, 3.4, 
        3.4, 3.2, 3.1, 3.1, 3.0, 3.2, 3.0, 3.0, 3.1, 3.0,
        3.2, 3.1, 2.9, 3.0, 3.0, 2.9, 2.9, 2.8, 2.8, 2.8,
        2.8, 2.7, 2.6, 2.7, 2.6, 2.5, 2.5, 3.0, 2.9, 2.8, 
        2.8, 2.9, 2.7, 2.7, 2.7, 2.4, 2.1, 1.9, 2.1, 2.0,
        2.1, 2.2, 2.1, 1.9, 1.9
    ]
};
const allEmissionValues =
    Object.values(emissionsData).flat();
const maxEmission =
    Math.max(...allEmissionValues);
Object.entries(emissionsData).forEach(
    ([country, values]) => {

        const row =
            document.createElement("div");

        row.className =
            "emission-row";
        const countryName =
            document.createElement("div");
        countryName.className =
            "emission-country";
        countryName.textContent =
            country;
        const barArea =
            document.createElement("div");
        barArea.className =
            "emission-bar-area";
        const bar =
            document.createElement("div");
        bar.className =
            "emission-bar";
        let currentYearIndex = 0;
        const firstValue =
            values[currentYearIndex];
        bar.style.width =
            `${(firstValue / maxEmission) * 100}%`;
        const value =
            document.createElement("div");
        value.className =
            "emission-value";
        value.textContent =
            `${firstValue.toFixed(1)} t`;


        barArea.appendChild(bar);
        row.appendChild(countryName);
        row.appendChild(barArea);
        row.appendChild(value);
        emissionsChart.appendChild(row);
        row.dataset.country =
            country;
        row._values =
            values;
        row._bar =
            bar;
        row._value =
            value;
    }
);

const yearDisplay =
    document.querySelector("#selected-year");
const yearSlider =
    document.querySelector("#year-slider");
const timeline =
    document.querySelector("#emissions-timeline");

if (timeline) {
    years.forEach((year, index) => {
        const yearElement =
            document.createElement("span");
        yearElement.textContent =
            year;
        yearElement.dataset.index =
            index;
        timeline.appendChild(
            yearElement
        );
    });
}
window.addEventListener("scroll", () => {
    const section =
        document.querySelector("#emissions");
    if (!section) return;
    const rect =
        section.getBoundingClientRect();
    const start =
        window.innerHeight * 0.75;
    const end =
        -section.offsetHeight +
        window.innerHeight * 0.75;
    const progress =
        Math.min(
            Math.max(
                (start - rect.top) /
                (start - end),
                0
            ),
            1
        );

    const currentYear =
    Number(yearSlider.value);

const yearIndex =
    currentYear - 1970;
        if (yearDisplay) {

            yearDisplay.textContent =
                currentYear;
        }
        if (timeline) {
            const yearElements =
                timeline.querySelectorAll(
                    "span"
                );
            yearElements.forEach(
                (element, index) => {

                    element.classList.toggle(
                        "active",
                        index === yearIndex
                    );
                }
            );
        }
        emissionsChart
            .querySelectorAll(
                ".emission-row"
            )
            .forEach(row => {
                const values =
                    row._values;
                const value =
                    values[yearIndex];
                if (
                    value === undefined ||
                    value === null
                ) return;
                const bar =
                    row._bar;
                const valueElement =
                    row._value;
                bar.style.width =
                    `${(value / maxEmission) * 100}%`;
                valueElement.textContent =
                    `${value.toFixed(1)} t`;
            });
    }
);
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const progress = Math.min(
        scrollY / 550,
        1
    );
    const scale =
        1 - (progress * 0.58);
    const x =
        progress * -38;
    const y =
        progress * -43;

    heroTitle.style.transform = `
        translate(
            calc(-50% + ${x}vw),
            calc(-50% + ${y}vh)
        )
        scale(${scale})
    `;
    const titleOpacity =
    Math.max(
        0,
        1 - progress * 2.5
    );
title.style.opacity =
    titleOpacity;
subtitle.style.opacity = 1;
    const indicatorOpacity =
        Math.max(
            0,
            1 - scrollY / 100
        );
    scrollIndicator.style.opacity =
        indicatorOpacity;
    const waveOpacity =
        Math.max(
            0,
            1 - scrollY / 300
        );
    waves.style.opacity =
        waveOpacity;
});
yearSlider.addEventListener("input", () => {
    const currentYear =
        Number(yearSlider.value);
    const yearIndex =
        currentYear - 1970;
    yearDisplay.textContent =
        currentYear;
    emissionsChart
        .querySelectorAll(".emission-row")
        .forEach(row => {
            const values =
                row._values;
            const value =
                values[yearIndex];
            if (
                value === undefined ||
                value === null
            ) return;
            row._bar.style.width =
                `${(value / maxEmission) * 100}%`;
            row._value.textContent =
                `${value.toFixed(1)} t`;
        });
});
const energyComparison =
    document.querySelector(".energy-comparison");
if (energyComparison) {

    const energyObserver =
        new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        energyComparison.classList.add(
                            "is-visible"
                        );
                        energyObserver.unobserve(
                            energyComparison
                        );
                    }
                });
            },
            {threshold: 0.35 }
        );
    energyObserver.observe(
        energyComparison
    );
}
const islandNames = {
    PG: "PAPUA NEW GUINEA",
    PW: "PALAU",
    FM: "MICRONESIA",
    MH: "MARSHALL ISLANDS",
    MP: "NORTHERN MARIANA ISLANDS",
    GU: "GUAM",
    NR: "NAURU",
    TV: "TUVALU",
    SB: "SOLOMON ISLANDS",
    VU: "VANUATU",
    FJ: "FIJI",
    NC: "NEW CALEDONIA",
    WS: "SAMOA",
    TO: "TONGA",
    AS: "AMERICAN SAMOA",
    PF: "FRENCH POLYNESIA"
};
const renewableMix = {
    PG: {
        name: "PAPUA NEW GUINEA",
        sources: [
            ["Biogas", 0.59],
            ["Geothermal", 2.03],
            ["Renewable hydropower", 17.31],
            ["Solar photovoltaic", 0.12],
            ["Solid biofuels", 0.10]
        ]
    },

    PW: {
        name: "PALAU",
        sources: [
            ["Solar photovoltaic", 24.2]
        ]
    },

    FM: {
        name: "MICRONESIA",
        sources: [
            ["Solar photovoltaic", 11.1],
            ["Renewable hydropower", 1.44],
            ["Wind energy", 1]
        ]
    },

    MH: {
        name: "MARSHALL ISLANDS",
        sources: [
            ["Solar photovoltaic", 3.01]
        ]
    },

    GU: {
        name: "GUAM",
        sources: [
            ["Solar photovoltaic", 8.9],
            ["Wind energy", 0.03]
        ]
    },

    NR: {
        name: "NAURU",
        sources: [
            ["Solar photovoltaic", 10.4]
        ]
    },

    TV: {
        name: "TUVALU",
        sources: [
            ["Solar photovoltaic", 17.5]
        ]
    },

    SB: {
        name: "SOLOMON ISLANDS",
        sources: [
            ["Solar photovoltaic", 6],
            ["Solid biofuels", 3],
            ["Renewable hydropower", 0.82]
        ]
    },

    VU: {
        name: "VANUATU",
        sources: [
            ["Renewable hydropower", 11.38],
            ["Solar photovoltaic", 8.75],
            ["Wind energy", 3.5]
        ]
    },

    FJ: {
        name: "FIJI",
        sources: [
            ["Liquid biofuels", 0.01],
            ["Wind energy", 0.01],
            ["Renewable hydropower", 46.9],
            ["Solar photovoltaic", 1.25],
            ["Solid biofuels", 10.4]
        ]
    },

    NC: {
        name: "NEW CALEDONIA",
        sources: [
            ["Renewable hydropower", 13.5],
            ["Solar photovoltaic", 9.15],
            ["Wind energy", 2.57],
            ["Liquid biofuels", 0.02]
        ]
    },

    WS: {
        name: "SAMOA",
        sources: [
            ["Renewable hydropower", 28.4],
            ["Solar photovoltaic", 12.4],
            ["Wind energy", 0.07]
        ]
    },

    TO: {
        name: "TONGA",
        sources: [
            ["Solar photovoltaic", 15.4],
            ["Wind energy", 2]
        ]
    },

    AS: {
        name: "AMERICAN SAMOA",
        sources: []
    },

    PF: {
        name: "FRENCH POLYNESIA",
        sources: [
            ["Renewable hydropower", 21.6],
            ["Solar photovoltaic", 6.48],
            ["Wind  energy", 0.01]
        ]
    }
};
const mapTooltip = document.createElement("div");
mapTooltip.className = "map-tooltip";
document.body.appendChild(mapTooltip);

document.querySelectorAll(".pacific-svg path[id]").forEach(island => {

    const data = renewableMix[island.id];

    if (!data) return;

    island.addEventListener("mouseenter", () => {

        let html = `
            <div class="tooltip-country">${data.name}</div>
            <div class="tooltip-year">RENEWABLE ENERGY · 2023</div>
        `;

        if (data.sources.length === 0) {
            html += `<div class="tooltip-no-data">No data available</div>`;
        } else {
            data.sources.forEach(([source, percentage]) => {
                html += `
                    <div class="energy-source">
                        <span>${source}</span>
                        <strong>${percentage}%</strong>
                    </div>
                `;
            });
        }

        mapTooltip.innerHTML = html;
        mapTooltip.style.display = "block";
    });

    island.addEventListener("mousemove", (event) => {

        mapTooltip.style.left = `${event.clientX + 15}px`;
        mapTooltip.style.top = `${event.clientY + 15}px`;

    });

    island.addEventListener("mouseleave", () => {
        mapTooltip.style.display = "none";
    });
});

const labelOffsets = {
    PG: { x: 0, y: 18 },

    PW: { x: 0, y: -8 },
    FM: { x: 0, y: -12 },
    MH: { x: 0, y: -10 },

    MP: { x: 0, y: -10 },
    GU: { x: 12, y: 0 },

    NR: { x: 0, y: -10 },
    TV: { x: 12, y: 0 },

    SB: { x: 0, y: 15 },
    VU: { x: 15, y: 3 },
    FJ: { x: 18, y: -3 },
    NC: { x: 0, y: 18 },

    WS: { x: 15, y: -3 },
    TO: { x: 15, y: 3 },
    AS: { x: 18, y: 0 },
    PF: { x: 20, y: 0 }
};


function createIslandLabels() {
    const svg = document.querySelector(".pacific-svg");
    const labelGroup = document.querySelector("#map-labels");
    if (!svg || !labelGroup) return;

    labelGroup.innerHTML = "";

    const svgPoint = svg.createSVGPoint();

    Object.entries(islandNames).forEach(([id, name]) => {

        const island = document.getElementById(id);

        if (!island) {
            console.warn(`Island ${id} was not found.`);
            return;
        }
        const rect = island.getBoundingClientRect();
        const screenX = rect.left + rect.width / 2;
        const screenY = rect.top + rect.height / 2;
        svgPoint.x = screenX;
        svgPoint.y = screenY;
        const inverse = svg.getScreenCTM().inverse();
        const point = svgPoint.matrixTransform(inverse);
        const offset = labelOffsets[id] || {
            x: 0,
            y: -10
        };
        const label = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "text"
        );
        label.classList.add("map-label");
        if (id === "PG") {
            label.classList.add("png-label");
        }
        label.textContent = name;
        label.setAttribute(
            "x",
            point.x + offset.x
        );
        label.setAttribute(
            "y",
            point.y + offset.y
        );
        labelGroup.appendChild(label);
    });
}
window.addEventListener("load", createIslandLabels);
window.addEventListener("resize", createIslandLabels);

const startGameButton =
    document.querySelector("#start-game");
const mapContainer =
    document.querySelector(".pacific-map-container");
const gamePanel =
    document.querySelector("#game-panel");
const creditsDisplay =
    document.querySelector("#credits-left");
const creditsProgress =
    document.querySelector("#credits-progress");
const selectedIslandName =
    document.querySelector("#selected-island-name");
const selectedIslandHint =
    document.querySelector("#selected-island-hint");
const investmentList =
    document.querySelector("#investment-list");
const impactButton =
    document.querySelector("#see-impact");
let gameCredits = 100;
let selectedIsland = null;
const investments = {};
if (startGameButton) {
    startGameButton.addEventListener("click", () => {
        mapContainer.classList.add("game-active");
        gamePanel.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });
}
document
    .querySelectorAll(".pacific-svg path[id]")
    .forEach(island => {

        if (!islandNames[island.id]) return;

        island.addEventListener("click", () => {

            if (
                !mapContainer.classList.contains(
                    "game-active"
                )
            ) return;

            selectedIsland = island.id;

            const name =
                islandNames[island.id];

            selectedIslandName.textContent =
                name;

            selectedIslandHint.textContent =
                "Choose an energy source to invest.";

            document
                .querySelectorAll(
                    ".pacific-svg path[id]"
                )
                .forEach(path => {
                    path.style.opacity =
                        path === island
                            ? "1"
                            : "0.55";
                });

        });

    });
document
    .querySelectorAll(".energy-option")
    .forEach(button => {

        button.addEventListener("click", () => {

            if (!selectedIsland) {

                selectedIslandHint.textContent =
                    "Select an island first.";

                return;
            }

            const cost =
                Number(
                    button.dataset.cost
                );

            const energy =
                button.dataset.energy;

            if (gameCredits < cost) {

                selectedIslandHint.textContent =
                    "Not enough credits.";

                return;
            }


            gameCredits -= cost;


            if (!investments[selectedIsland]) {
                investments[selectedIsland] = {};
            }


            if (
                !investments[selectedIsland][energy]
            ) {
                investments[selectedIsland][energy] = 0;
            }


            investments[selectedIsland][energy] += cost;


            updateGameUI();

        });

    });
function updateGameUI() {

    creditsDisplay.textContent =
        gameCredits;

    creditsProgress.style.width =
        `${gameCredits}%`;


    renderInvestments();


    if (gameCredits < 10) {

        document
            .querySelectorAll(".energy-option")
            .forEach(button => {

                const cost =
                    Number(button.dataset.cost);

                button.disabled =
                    gameCredits < cost;

            });

    }
    impactButton.disabled =
        gameCredits === 100;

}

function renderInvestments() {

    const islands =
        Object.keys(investments);
    if (islands.length === 0) {

        investmentList.textContent =
            "No investments yet.";

        return;

    }


    investmentList.innerHTML = "";

    islands.forEach(islandId => {

        const islandName =
            islandNames[islandId];

        const islandInvestments =
            investments[islandId];


        const row =
            document.createElement("div");

        let total = 0;


        Object.values(
            islandInvestments
        ).forEach(value => {
            total += value;
        });


        row.textContent =
            `${islandName} — ${total} credits`;


        investmentList.appendChild(row);

    });

}
const seeImpactButton =
    document.getElementById("see-impact");

const impactSummary =
    document.getElementById("impact-summary");

const backToGameButton =
    document.getElementById("back-to-game");

const totalInvestedElement =
    document.getElementById("total-invested");

const impactSolar =
    document.getElementById("impact-solar");

const impactWind =
    document.getElementById("impact-wind");

const impactGeothermal =
    document.getElementById("impact-geothermal");

const impactHydro =
    document.getElementById("impact-hydro");
function calculatePacificImpact() {

    let totalInvested = 0;

    let solar = 0;
    let wind = 0;
    let geothermal = 0;
    let hydro = 0;
    Object.keys(investments).forEach(islandId => {

        const islandInvestments =
            investments[islandId];

        Object.keys(islandInvestments).forEach(energy => {

            const amount =
                islandInvestments[energy];

            totalInvested += amount;


            if (energy === "solar") {
                solar += amount;
            }

            if (energy === "wind") {
                wind += amount;
            }

            if (energy === "geothermal") {
                geothermal += amount;
            }

            if (energy === "hydro") {
                hydro += amount;
            }

        });

    });
    let environmentalImpact = 0;


    Object.keys(investments).forEach(islandId => {

        const islandInvestments =
            investments[islandId];


        Object.keys(islandInvestments).forEach(energy => {

            const amount =
                islandInvestments[energy];

            if (energy === "solar") {

                environmentalImpact +=
                    amount * 0.08;

            }

            if (energy === "wind") {

                environmentalImpact +=
                    amount * 0.07;

            }



            if (energy === "geothermal") {

                const volcanicIslands = [
                    "VU",
                    "FJ",
                    "TO",
                    "WS",
                    "AS",
                    "PF",
                    "PG",
                    "SB"
                ];


                if (
                    volcanicIslands.includes(
                        islandId
                    )
                ) {

                    environmentalImpact +=
                        amount * 0.12;

                } else {

                    environmentalImpact -=
                        amount * 0.10;

                }

            }
            if (energy === "hydro") {

                const hydroFriendlyIslands = [
                    "PG",
                    "FJ",
                    "VU",
                    "WS",
                    "SB",
                    "NC"
                ];


                if (
                    hydroFriendlyIslands.includes(
                        islandId
                    )
                ) {

                    environmentalImpact +=
                        amount * 0.09;

                } else {

                    environmentalImpact -=
                        amount * 0.06;

                }

            }

        });

    });

    let impactPercentage = 0;


    if (totalInvested > 0) {

        impactPercentage =
            (environmentalImpact /
                totalInvested) * 100;

    }

    impactPercentage =
        Math.max(
            -100,
            Math.min(
                100,
                impactPercentage
            )
        );


    return {
        total: totalInvested,
        solar: solar,
        wind: wind,
        geothermal: geothermal,
        hydro: hydro,
        impact: impactPercentage
    };

}

if (seeImpactButton) {

    seeImpactButton.addEventListener(
        "click",
        function () {

            const result =
                calculatePacificImpact();

            if (totalInvestedElement) {

                totalInvestedElement.textContent =
                    result.total;

            }


            if (impactSolar) {

                impactSolar.textContent =
                    result.solar;

            }

            if (impactWind) {

                impactWind.textContent =
                    result.wind;

            }

            if (impactGeothermal) {

                impactGeothermal.textContent =
                    result.geothermal;

            }

            if (impactHydro) {

                impactHydro.textContent =
                    result.hydro;

            }

            const impactPercentageElement =
                document.getElementById(
                    "impact-percentage"
                );
            if (impactPercentageElement) {

    const roundedImpact =
        Math.round(result.impact);

    impactPercentageElement.textContent =
        roundedImpact >= 0
            ? "+" + roundedImpact + "%"
            : roundedImpact + "%";
}
const impactExplanation =
    document.getElementById("impact-explanation");

if (impactExplanation) {

    const reasons = [];

    if (result.solar > 0) {

        reasons.push(
            "Solar investments contributed positively because solar energy is well suited to many Pacific islands."
        );

    }

    if (result.wind > 0) {

        reasons.push(
            "Wind investments also contributed positively to your overall result."
        );

    }

    if (result.geothermal > 0) {

        reasons.push(
            "Your geothermal investments were evaluated according to whether the islands are suitable for geothermal energy."
        );

    }

    if (result.hydro > 0) {

        reasons.push(
            "Your hydropower investments were evaluated according to the availability of suitable islands and river systems."
        );

    }


    if (result.impact > 0) {

        impactExplanation.textContent =
            "Your result is positive because your investments generally favoured renewable energy choices that are well suited to the islands you selected. " +
            reasons.join(" ");

    } else if (result.impact < 0) {

        impactExplanation.textContent =
            "Your result is negative because some of your investments were placed in situations where that energy source is less suitable. " +
            reasons.join(" ");

    } else {

        impactExplanation.textContent =
            "Your result is neutral. Your investments created a balance between positive and less suitable energy choices.";

    }

}
            if (impactSummary) {
                impactSummary.classList.add(
                    "visible"
                );

            }
           

            seeImpactButton.style.display =
                "none";

        }
    );

}

if (backToGameButton) {

    backToGameButton.addEventListener(
        "click",
        function () {

            if (impactSummary) {

                impactSummary.classList.remove(
                    "visible"
                );
            }

            if (seeImpactButton) {
                seeImpactButton.style.display =
                    "block";

            }
        }
    );
}
updateGameUI();