function DomElement(selector, height, width, bg, fontSize) {
    this.selector = selector;
    this.height = height;
    this.width = width;
    this.bg = bg;
    this.fontSize = fontSize;

    this.createElement = function () {
        let element;

        if (this.selector.startsWith('.')) {
            element = document.createElement('div');
            element.className = this.selector.slice(1);
        } else if (this.selector.startsWith('#')) {
            element = document.createElement('p');
            element.id = this.selector.slice(1);
        } else {
            console.log('Неверный селектор');
            return;
        }

        element.style.cssText = `
            height: ${this.height};
            width: ${this.width};
            background: ${this.bg};
            font-size: ${this.fontSize};
        `;

        element.textContent = 'Это созданный DOM-элемент!';

        document.body.append(element);
    };
}

const block = new DomElement(
    '.block',
    '150px',
    '300px',
    'lightblue',
    '20px'
);

const blockBest = new DomElement(
    '#best',
    '150px',
    '300px',
    'lightblue',
    '20px'
);

block.createElement();

blockBest.createElement();
