class GiveawaySystem {
    constructor() {
        this.gifts = [];
        this.loadGifts();
    }
    
    async loadGifts() {
        try {
            const response = await fetch('/gifts');
            if (!response.ok) throw new Error('Network response was not ok');
            this.gifts = await response.json();
            this.updateGiftBoxState();
        } catch (error) {
            console.error('Error loading gifts:', error);
            this.gifts = [];
        }
    }
    
    async removeGift(giftLink) {
        try {
            const response = await fetch('/remove-gift', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ giftLink }),
            });
            if (!response.ok) throw new Error('Network response was not ok');
            console.log(`Gift removed: ${giftLink}`);
        } catch (error) {
            console.error('Error removing gift:', error);
        }
    }
    
    async openGift() {
        if (this.gifts.length === 0) {
            this.showNoGiftsMessage();
            return;
        }
        
        const giftBox = document.getElementById('giftBox');
        giftBox.classList.add('opening');
        
        setTimeout(async () => {
            const selectedGift = this.gifts[0];
            await this.removeGift(selectedGift); // Remove the gift from the server
            
            this.showGiftResult(selectedGift);
            window.open(selectedGift, '_blank');
            this.updateGiftBoxState();
            giftBox.classList.remove('opening');
        }, 1000);
    }
    
    // ... (rest of the class remains unchanged)
}

// Initialize giveaway system
let giveawaySystem;

document.addEventListener('DOMContentLoaded', function() {
    giveawaySystem = new GiveawaySystem();
    // ... (rest of the initialization code remains unchanged)
});
