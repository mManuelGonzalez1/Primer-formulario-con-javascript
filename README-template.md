# Frontend Mentor - Newsletter sign-up form with success message solution

![This is the solution for the Newsletter sign-up form with success message coding challenge](./preview.jpg)

## Table of contents

  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)



### The challenge

The challenge was to build out a newsletter form and get it looking as close to the design as possible.

I could use any tools i liked to help me complete the challenge.

My users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

  ## Mobile
![](./iPhone-14-Pro-412.99713134765625x952.9971313476562.png)
![](./Pixel-7-Pro-504.9999694824219x1095.png)

  ## Desktop
![](./Macbook-Air-1640.9942626953125x1026.9886474609375.png)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Grid
- Mobile-first workflow
- Javascript 
- DOM mangment 

### What I learned

1.The topic of vertical positioning and the use of the <span> tag to place images inside a paragraph:

I reviewed this concept with the bullets from the main image, since they had to be replaced by the red image. It really helped me align the text and the image. Honestly, I hadn’t used it in a long time.

2.The difference between a submit button and a regular button:

Honestly, I thought they did the same thing, but I realized they don’t—my JavaScript worked, but it wasn’t actually sending me anywhere.

3.Refreshing the idea that to navigate to other programmed pages you must use the <a> tag:

With a label type="button" you’ll never achieve that result.

4.Use of window.location.href:

This was a key learning. I understood that if I want to share information between windows, I need to do the following:

  1. Create a new JS file to handle the DOM, because if I reuse the same one, when refreshing the page all the functions from the previous page are executed again, causing an error on the new page.

  2. The variable that I want to send to another page must be defined in the first page and then redefined in the second page.

5.The use of localStorage to save variables or elements needed for other pages:
This learning was super important. I’d like to share what I did in the DOM.
```js
window.addEventListener('DOMContentLoaded', () => {
    // 1. Leemos el valor guardado con la llave 'emailConfirmacion'.
    const emailUsuario = localStorage.getItem('EmailConfirmacion');
    const nombreEmail=document.getElementById("variableEmail");

    if (emailUsuario && nombreEmail) {
        // 2. Lo insertamos en la página.
        nombreEmail.textContent = emailUsuario;

        // 3. (Opcional, pero recomendado) Limpiamos el dato para no dejarlo guardado para siempre.
        localStorage.removeItem('EmailConfirmacion');
    }
});

```

6.The use of multiple CSS files if necessary:

I’m not really sure if this is best practice or not, but for this project I had to create one CSS file for the newsletter and another one for the confirmation page, since the designs—especially on desktop—were clashing with each other.


### Continued development

-The use of grid position 
-The DOM mangment an d its events 
-The forms structure in html 


## Author

- Website - [Manuel Felipe Gonzalez](https://www.your-site.com)
- Frontend Mentor - [@mManuelGonzalez1](https://www.frontendmentor.io/profile/mManuelGonzalez1)





