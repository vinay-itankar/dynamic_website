// Publications Dynamic Loader
const API_URL = 'http://localhost:3000/api/publications';

// Fetch and display publications
async function loadPublications() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Failed to fetch publications');
        }
        
        const publications = await response.json();
        
        // Categorize publications by type
        const categorized = {
            'International Journal': [],
            'National Journal': [],
            'International Conference': [],
            'National Conference': [],
            'Research Profiles': []
        };
        
        publications.forEach(pub => {
            if (categorized[pub.type]) {
                categorized[pub.type].push(pub);
            }
        });
        
        // Update counts
        updatePublicationCounts(categorized);
        
        // Render each category
        renderPublicationCategory('International Journal', categorized['International Journal'], 'international-journal-list');
        renderPublicationCategory('National Journal', categorized['National Journal'], 'national-journal-list');
        renderPublicationCategory('International Conference', categorized['International Conference'], 'international-conference-list');
        renderPublicationCategory('National Conference', categorized['National Conference'], 'national-conference-list');
        renderPublicationCategory('Research Profiles', categorized['Research Profiles'], 'research-profiles-list');
        
    } catch (error) {
        console.error('Error loading publications:', error);
        showError('Unable to load publications. Please try again later.');
    }
}

// Update publication counts in the stats section
function updatePublicationCounts(categorized) {
    // Count variables for each category
    const internationalJournalCount = categorized['International Journal'].length;
    const nationalJournalCount = categorized['National Journal'].length;
    const internationalConferenceCount = categorized['International Conference'].length;
    const nationalConferenceCount = categorized['National Conference'].length;
    const researchProfilesCount = categorized['Research Profiles'].length;
    const totalPublications = internationalJournalCount + nationalJournalCount + internationalConferenceCount + nationalConferenceCount + researchProfilesCount;
    
    console.log('Publication Counts:', {
        'International Journal': internationalJournalCount,
        'National Journal': nationalJournalCount,
        'International Conference': internationalConferenceCount,
        'National Conference': nationalConferenceCount,
        'Research Profiles': researchProfilesCount,
        'Total': totalPublications
    });
    
    // Update total count in section title
    const totalElement = document.querySelector('.section-title h4');
    if (totalElement) {
        totalElement.textContent = `Total Publications : ${totalPublications}`;
    }
    
    // Update individual counts by finding the correct count box based on label
    const countBoxes = document.querySelectorAll('.count-box');
    countBoxes.forEach(box => {
        const label = box.querySelector('p strong');
        const counter = box.querySelector('span[data-toggle="counter-up"]');
        
        if (label && counter) {
            const labelText = label.textContent.trim();
            let count = 0;
            
            if (labelText === 'International Journal') {
                count = internationalJournalCount;
            } else if (labelText === 'National Journal') {
                count = nationalJournalCount;
            } else if (labelText === 'International Conference') {
                count = internationalConferenceCount;
            } else if (labelText === 'National Conference') {
                count = nationalConferenceCount;
            } else if (labelText === 'Research Profiles') {
                count = researchProfilesCount;
            }
            
            // Destroy any existing counter-up instance
            if (typeof $ !== 'undefined' && typeof $.fn.counterUp !== 'undefined') {
                $(counter).removeData('counterup-nums');
            }
            
            // Set the count value directly
            counter.textContent = count;
            counter.setAttribute('data-count', count);
            
            console.log(`Setting ${labelText} to ${count}`);
        }
    });
}

// Render publications for a specific category
function renderPublicationCategory(categoryName, publications, elementId) {
    const container = document.getElementById(elementId);
    if (!container) {
        console.warn(`Container ${elementId} not found`);
        return;
    }
    
    if (publications.length === 0) {
        container.innerHTML = '<li><p>No publications available in this category.</p></li>';
        return;
    }
    
    // Special rendering for Research Profiles
    if (categoryName === 'Research Profiles') {
        container.innerHTML = publications.map((pub, index) => {
            return `<li><p>${pub.title} <a href="${pub.url}">Link<i class="icofont-external-link"></i></a></p></li>`;
        }).join('');
        return;
    }
    
    // Standard rendering for other categories
    container.innerHTML = publications.map((pub, index) => {
        let publicationText = `<p>${pub.authors}, `;
        
        // Add title with link if URL exists
        if (pub.url) {
            publicationText += `<a href="${pub.url}">"${pub.title}"</a>, `;
        } else {
            publicationText += `"${pub.title}", `;
        }
        
        // Add venue and year
        publicationText += `${pub.venue}`;
        if (pub.year) {
            publicationText += `, ${pub.year}`;
        }
        publicationText += `.`;
        
        // Add link icon if URL exists
        if (pub.url) {
            publicationText += ` <a href="${pub.url}">Link<i class="icofont-external-link"></i></a>`;
        }
        
        publicationText += `</p>`;
        
        return `<li>${publicationText}</li>`;
    }).join('');
}

// Show error message
function showError(message) {
    const sections = ['international-journal-list', 'national-journal-list', 'international-conference-list', 'national-conference-list', 'research-profiles-list'];
    sections.forEach(id => {
        const container = document.getElementById(id);
        if (container) {
            container.innerHTML = `<li><p style="color: red;">${message}</p></li>`;
        }
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    loadPublications();
});
