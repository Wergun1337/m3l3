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
            position: absolute;
            left: 0px;
            top: 0px;
        `;

        document.body.append(element);

        this.element = element;

        return element;
    };
}

function handleKeydown(callback) {
    document.addEventListener('keydown', callback);
}

document.addEventListener('DOMContentLoaded', function () {

    const square = new DomElement(
        '.square',
        '100px',
        '100px',
        'tomato',
        '16px'
    );
    square.createElement();

    handleKeydown(function (event) {

        const step = 10;

        let top = parseInt(square.element.style.top);
        let left = parseInt(square.element.style.left);

        switch (event.key) {
            case 'ArrowUp':
                top -= step;
                break;

            case 'ArrowDown':
                top += step;
                break;

            case 'ArrowLeft':
                left -= step;
                break;

            case 'ArrowRight':
                left += step;
                break;

            default:
                return;
        }

        square.element.style.top = `${top}px`;
        square.element.style.left = `${left}px`;

    });

});



