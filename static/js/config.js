// Google Ad Manager IDs. On localhost the site runs in preview mode: banner boxes
// are labelled placeholders and rewarded ads are simulated.
window.BFG_CONFIG = {
    networkId: '23395801516',
    // Enter each ad unit code from Inventory > Ad units. An empty entry shows no ad.
    gamUnits: {
        rewarded: 'finquizzy.com_reward',
        interstitial: 'finquizzy.com_inter',
        anchor: 'finquizzy.com_anchor', // sticks to the bottom of the screen
        bfg_top: 'finquizzy.com_d1',
        bfg_quiz_home: 'finquizzy.com_d2',
        bfg_quiz_start: 'finquizzy.com_d2',
        bfg_result: 'finquizzy.com_d3',
        bfg_content: 'finquizzy.com_d1',
    },
    gtmId: '',          // Google Tag Manager, e.g. 'GTM-XXXXXXX'
};
