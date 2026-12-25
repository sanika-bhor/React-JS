// import '../Components.css/MyComponent.css';    //for this use myComponent.css
import style from '../Components.css/MyComponent.module.css';   //for this use myComponent.module.css

function MyComponent() {
    return (
        <div className={style.container}>
            <h2 className={style.heading}>
                Transflower Learning
            </h2>
        </div>
        // <div className="container">
        //      <h2 className="heading">
        //          Transflower Learning
        //      </h2>
        // </div>

        
    );
}

export default MyComponent;