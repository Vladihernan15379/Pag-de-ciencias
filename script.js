const topicData = {
  definition: {
    title: 'Definicion',
    text: 'Los tioles son compuestos orgánicos que contienen el grupo funcional –SH (azufre e hidrógeno unidos) pegado a una cadena de carbono. Son el equivalente azufrado de los alcoholes (–OH → –SH). También se les conoce como mercaptanos, porque tienen la capacidad de "atrapar" mercurio y otros metales.\n\nFórmula general: R–SH\n\nSu característica más conocida es que tienen un olor muy fuerte y penetrante, parecido a huevo podrido, ajo o col en descomposición, y el ser humano puede detectarlo incluso en cantidades muy pequeñas.\n\n¿Dónde se encuentran?\n- Gas natural / gas doméstico → se le añade un tiol (etanotiol) para detectar fugas\n- Cebolla y ajo → contienen tioles que producen su olor e irritación en los ojos\n- Zorrillo (mofeta) → su líquido de defensa contiene tioles\n- Cuerpo humano → el aminoácido cisteína tiene un grupo –SH, esencial en proteínas\n- Cerveza → algunos tioles volátiles contribuyen a su aroma\n- Café y carne asada → en pequeñas cantidades, contribuyen a su aroma\n- Industria → se usan en la fabricación de plásticos, pesticidas y caucho\n\n¿Para qué sirven?\n- Detectar fugas de gas → se añaden al gas natural y LP para darles olor\n- Defensa en animales → mecanismo de defensa por su olor fuerte\n- Aroma en alimentos → contribuyen al aroma del café y la carne asada',
    image: 'imagen/fondo-Definicion.jpg'
  },
  nomenclature: {
    title: 'Nomenclatura',
    text: '1. Nomenclatura IUPAC\nSe identifica la cadena más larga que contenga el carbono unido al –SH\nSe numera la cadena dando el localizador más bajo al carbono con el grupo –SH\nSe toma el nombre del alcano correspondiente (metano, etano, propano, butano, etc.) de forma completa\nSe agrega el sufijo "-tiol" al nombre del alcano\n\nReglas adicionales:\n- Si hay más de un –SH, se usa el prefijo "di-", "tri-", etc., antes del sufijo (ej. "-ditiol")\n- Si hay otros sustituyentes en la cadena, se nombran con sus localizadores correspondientes, en orden alfabético\n\n2. Nomenclatura con "mercapto"\nSe usa cuando el –SH no es el grupo principal (hay otro grupo de mayor prioridad, como un ácido o una cetona)\nEn ese caso, el –SH se nombra como sustituyente con el prefijo "mercapto-"',
    image: 'imagen/fondo-Nomenclatura.jpg'
  },
  naming: {
    title: 'Como se nombra',
    text: 'El nombramiento de los tioles sigue una lógica muy sencilla una vez que se identifica la cadena principal. Lo más importante es ubicar el grupo –SH y contar correctamente los carbonos para asignar el nombre adecuado.\n\nEjemplo 1: CH₃–SH\n- Tiene 1 carbono → metano\n- Se agrega "-tiol" → metanotiol\n\nEjemplo 2: CH₃–CH₂–SH\n- Tiene 2 carbonos → etano\n- Se agrega "-tiol" → etanotiol\n\nCuando el grupo –SH no es el grupo funcional principal de la molécula, se usa el prefijo mercapto- para indicar su presencia como sustituyente. Esto ocurre cuando existe otro grupo de mayor prioridad, por ejemplo un ácido carboxílico, una cetona o un alcohol. En esos casos, el tiol ya no se nombra como sufijo principal, sino como un grupo secundario dentro del nombre.',
    image: 'imagen/metanotiol.png',
    secondImage: 'imagen/Etanotiol.jpeg'
  },
  structure: {
    title: 'Estructura',
    text: 'Los tioles son compuestos orgánicos que se consideran los análogos de azufre de los alcoholes. En lugar de tener un grupo hidroxilo (OH), contienen un grupo sulfhídrico o tiol (SH).\n\nLa R representa un radical orgánico, ya sea un grupo alquilo (cadena) o un arilo (anillo).\n\nLa S representa un átomo de azufre: es el elemento clave del grupo funcional. Pertenece al grupo 16 de la tabla periódica y cuenta con 6 electrones de valencia. Dos de ellos forman enlaces covalentes sencillos, uno con R y otro con H, mientras que los otros cuatro forman dos pares de electrones libres no enlazantes.\n\nLa H presenta un átomo de hidrógeno: se une directamente al azufre mediante un enlace covalente sencillo.',
    image: 'imagen/WhatsApp Image 2026-08-13 at 9.52.17 AM.jpeg'
  }
};

const buttons = document.querySelectorAll('.topic-button');
const overlay = document.getElementById('info-overlay');
const closeButton = document.getElementById('close-card');
const cardTitle = document.getElementById('card-title');
const cardText = document.getElementById('card-text');
const cardImage = document.getElementById('card-image');
const infoCard = document.getElementById('info-card');
const normalContent = document.getElementById('normal-content');
const examplesContainer = document.getElementById('examples-container');
const structureSecondary = document.getElementById('structure-secondary');
const secondaryImage = document.getElementById('secondary-image');
const secondaryText = document.getElementById('secondary-text');
const secondaryImage2 = document.getElementById('secondary-image-2');
const secondaryText2 = document.getElementById('secondary-text-2');
const secondaryImage3 = document.getElementById('secondary-image-3');
const secondaryText3 = document.getElementById('secondary-text-3');

function resetCard() {
  cardImage.style.backgroundImage = 'none';
  cardImage.classList.remove('has-image');

  if (secondaryImage) secondaryImage.style.backgroundImage = 'none';
  if (secondaryImage2) secondaryImage2.style.backgroundImage = 'none';
  if (secondaryImage3) secondaryImage3.style.backgroundImage = 'none';

  if (secondaryText) secondaryText.textContent = '';
  if (secondaryText2) secondaryText2.textContent = '';
  if (secondaryText3) secondaryText3.textContent = '';

  if (structureSecondary) {
    structureSecondary.style.display = 'none';
  }

  const example3Text = document.getElementById('example3-text');
  const example3Image = document.getElementById('example3-image');
  if (example3Text) example3Text.textContent = '';
  if (example3Image) {
    example3Image.style.backgroundImage = 'none';
    example3Image.classList.remove('has-image');
  }
}

function showTopic(topicKey) {
  const selected = topicData[topicKey];
  if (!selected) return;

  resetCard();

  normalContent.style.display = 'flex';
  examplesContainer.style.display = 'none';
  infoCard.classList.remove('info-card-structure', 'info-card-definition');

  cardTitle.textContent = selected.title;
  cardText.textContent = selected.text;

  if (selected.image) {
    cardImage.style.backgroundImage = `url('${selected.image}')`;
    cardImage.classList.add('has-image');
  }

  if (topicKey === 'definition' || topicKey === 'nomenclature') {
    infoCard.classList.add('info-card-definition');
  }

  if (topicKey === 'naming') {
    normalContent.style.display = 'none';
    examplesContainer.style.display = 'block';
    infoCard.classList.add('info-card-structure');

    const examples = [
      {
        text: 'Ejemplo 1: CH₃–SH\n- Tiene 1 carbono → la cadena base es metano\n- El grupo funcional –SH se incluye como sufijo → metanotiol\n\n¿Por qué se nombra así?\nPorque el nombre del compuesto se forma a partir del alcano correspondiente, en este caso metano, y se cambia la terminación "-o" por "-tiol" para indicar la presencia del grupo sulfhidrilo (–SH). Como solo hay un carbono, no hace falta indicar ninguna posición, porque el –SH siempre está en ese único carbono.',
        imageId: 'example1-image',
        image: selected.image
      },
      {
        text: 'Ejemplo 2: CH₃–CH₂–SH\n- Tiene 2 carbonos → la cadena base es etano\n- El grupo funcional –SH está en un extremo de la cadena → etanotiol\n\n¿Por qué se nombra así?\nPorque se elige la cadena más larga que contenga al grupo –SH y se numera para darle la posición más baja posible. En este caso, el azufre está unido al carbono terminal, y como solo hay dos carbonos, la posición del –SH no genera ambigüedad: el nombre correcto es etanotiol. Además, al ser un tiol simple, el sufijo "-tiol" basta para describirlo sin necesidad de usar prefijos adicionales.',
        imageId: 'example2-image',
        image: selected.secondImage
      },
      {
        text: 'Ejemplo 3: CH₃–CH₂–CH₂–SH\n- Cadena: C–C–C\n- Si el –SH está en el carbono 1 (extremo): se llama propan-1-tiol (o propano-1-tiol)\n- Si el –SH está en el carbono 2 (el del medio): se llama propan-2-tiol\n\n¿Por qué se nombra así?\nPorque con tres carbonos existen dos posiciones posibles para el grupo –SH, y la IUPAC exige asignar el localizador más bajo. Por eso se dice propan-1-tiol cuando el –SH está al extremo y propan-2-tiol cuando está en el centro. Es decir, "propanotiol" a secas es ambiguo — siempre se debe indicar el número del carbono donde está el –SH, porque puede haber más de una posición posible.\n\nFormación del nombre paso a paso:\n1. Cuenta los carbonos → 3 = "propan"\n2. Ubica el –SH y dale el número más bajo → ese número va antes de "tiol"\n3. Une todo: propan + (número) + tiol → ej. propan-1-tiol',
        imageId: 'example3-image',
        image: 'imagen/propanotiol.png'
      }
    ];

    examples.forEach((ex, idx) => {
      const textEl = document.getElementById(`example${idx + 1}-text`);
      const imgEl = document.getElementById(ex.imageId);

      if (textEl) textEl.textContent = ex.text;

      if (imgEl) {
        if (ex.image) {
          imgEl.style.backgroundImage = `url('${ex.image}')`;
          imgEl.classList.add('has-image');
        } else {
          imgEl.style.backgroundImage = 'none';
          imgEl.classList.remove('has-image');
        }
      }
    });
  }

  if (topicKey === 'structure') {
    infoCard.classList.add('info-card-structure');
    cardText.textContent = selected.text;

    if (structureSecondary) {
      structureSecondary.style.display = 'block';
    }

    if (secondaryImage) {
      secondaryImage.style.backgroundImage = "url('imagen/Etanotiol.jpeg')";
    }

    if (secondaryText) {
      secondaryText.textContent = 'El etanotiol es un compuesto orgánico de la familia de los tioles con fórmula CH3-CH2-SH, el cual se estructura como un alcano de dos carbonos unido a un grupo sulfhidrilo. Se trata de un líquido incoloro, volátil e inflamable, famoso por poseer un olor extremadamente fuerte y nauseabundo. Debido a esta propiedad, su aplicación principal radica en la seguridad industrial y doméstica, donde se utiliza como aditivo odorante para gases inodoros como el propano, el butano y el gas natural, permitiendo así detectar fugas de gas de manera rápida y prevenir explosiones o accidentes.';
    }
    if (secondaryImage2) {
      secondaryImage2.style.backgroundImage = "url('imagen/metanotiol.png')";
    }

    if (secondaryText2) {
      secondaryText2.textContent = 'El metanotiol, CH₃–SH, es el tiol más pequeño y también es altamente volátil. Tiene un olor muy fuerte y penetrante, parecido al de compuestos sulfhídricos en descomposición. Su estructura es sencilla: un átomo de carbono unido a un grupo sulfhidrilo, por lo que se comporta como el tiol más básico dentro de la familia.';
    }

    if (secondaryImage3) {
      secondaryImage3.style.backgroundImage = "url('imagen/propanotiol.png')";
    }

    if (secondaryText3) {
      secondaryText3.textContent = 'El propan-1-tiol, CH₃–CH₂–CH₂–SH, tiene tres carbonos en una cadena lineal y el grupo –SH en el extremo de la cadena. Su estructura es semejante a la de un propano con un hidrógeno reemplazado por un grupo sulfhidrilo, lo que le da propiedades de tiol: olor intenso, reactividad química y uso en procesos de identificación de compuestos orgánicos.';
    }  }

  overlay.classList.add('visible');

  buttons.forEach((button) => {
    const isActive = button.dataset.topic === topicKey;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function closeTopic() {
  overlay.classList.remove('visible');
  buttons.forEach((button) => {
    button.classList.remove('active');
    button.setAttribute('aria-pressed', 'false');
  });
}

buttons.forEach((button) => {
  button.addEventListener('click', () => showTopic(button.dataset.topic));
});

closeButton.addEventListener('click', closeTopic);

overlay.addEventListener('click', (event) => {
  if (event.target === overlay) {
    closeTopic();
  }
});
